import { NodeFileSystemAdapter } from './infrastructure/node-file-system.adapter';
import { NodeCommandExecutorAdapter } from './infrastructure/node-command-executor.adapter';
import { ConsoleLoggerAdapter } from './infrastructure/console-logger.adapter';
import { TaskScannerService } from './application/task-scanner.service';
import { TaskExecutorService } from './application/task-executor.service';
import { ChangeDetectorService } from './application/change-detector.service';
import { TaskMonitorScheduler } from './application/task-monitor.scheduler';

/**
 * Huvudapplikation - Dependency Injection Container
 * Sätter upp hexagonal arkitektur med adapters och services
 */
class Application {
  private scheduler: TaskMonitorScheduler | null = null;

  constructor(
    private readonly tasksBasePath: string = './tasks',
    private readonly intervalMs: number = 60000
  ) {}

  /**
   * Startar applikationen
   */
  async start(): Promise<void> {
    const logger = new ConsoleLoggerAdapter();
    logger.info('Starting Task Monitor Application');
    logger.info(`Monitoring directory: ${this.tasksBasePath}`);
    logger.info(`Scan interval: ${this.intervalMs}ms (${this.intervalMs / 1000}s)`);

    // Instantiera adapters (Infrastructure layer)
    const fileSystem = new NodeFileSystemAdapter();
    const commandExecutor = new NodeCommandExecutorAdapter();

    // Instantiera services (Application layer)
    const scanner = new TaskScannerService(fileSystem, this.tasksBasePath, logger);
    const executor = new TaskExecutorService(commandExecutor, logger);
    const changeDetector = new ChangeDetectorService(scanner, executor, logger);

    // Instantiera scheduler
    this.scheduler = new TaskMonitorScheduler(changeDetector, this.intervalMs);

    // Starta schedulern
    await this.scheduler.start();

    logger.info('Task Monitor Application started successfully');
  }

  /**
   * Stoppar applikationen
   */
  stop(): void {
    if (this.scheduler) {
      this.scheduler.stop();
      const logger = new ConsoleLoggerAdapter();
      logger.info('Task Monitor Application stopped');
    }
  }
}

// Main entry point
const main = async (): Promise<void> => {
  // Läs konfiguration från environment variables eller använd defaults
  const tasksBasePath = process.env.TASKS_PATH || './tasks';
  const intervalMs = process.env.SCAN_INTERVAL_MS
    ? parseInt(process.env.SCAN_INTERVAL_MS, 10)
    : 60000;

  const app = new Application(tasksBasePath, intervalMs);

  // Hantera graceful shutdown
  process.on('SIGINT', () => {
    console.log('\nReceived SIGINT signal, shutting down gracefully...');
    app.stop();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\nReceived SIGTERM signal, shutting down gracefully...');
    app.stop();
    process.exit(0);
  });

  try {
    await app.start();
  } catch (error) {
    console.error('Failed to start application:', error);
    process.exit(1);
  }
};

// Kör applikationen
if (require.main === module) {
  main().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
  });
}

export { Application };
