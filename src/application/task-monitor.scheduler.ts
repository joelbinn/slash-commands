import { ChangeDetectorService } from './change-detector.service';

/**
 * Scheduler som kör ändringsdetektering med jämna intervall
 * Följer Single Responsibility Principle - ansvarar endast för timing
 */
export class TaskMonitorScheduler {
  private intervalId: NodeJS.Timeout | null = null;
  private readonly intervalMs: number;

  constructor(
    private readonly changeDetector: ChangeDetectorService,
    intervalMs: number = 60000 // Default: 1 minut
  ) {
    this.intervalMs = intervalMs;
  }

  /**
   * Startar schedulern
   * Kör omedelbart och sedan med angivet intervall
   */
  async start(): Promise<void> {
    // Förhindra multipla intervaller
    if (this.intervalId !== null) {
      return;
    }

    // Kör omedelbart
    await this.executeTask();

    // Schemalägg framtida körningar
    this.intervalId = setInterval(() => {
      this.executeTask().catch(error => {
        console.error('Unhandled error in scheduled task:', error);
      });
    }, this.intervalMs);
  }

  /**
   * Stoppar schedulern
   */
  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Kontrollerar om schedulern körs
   */
  isRunning(): boolean {
    return this.intervalId !== null;
  }

  /**
   * Hämtar intervallet i millisekunder
   */
  getIntervalMs(): number {
    return this.intervalMs;
  }

  /**
   * Privat metod som exekverar detekteringsuppgiften
   */
  private async executeTask(): Promise<void> {
    await this.changeDetector.detectAndLogChanges();
  }
}
