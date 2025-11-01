import { TaskScannerService } from './task-scanner.service';
import { TaskExecutorService } from './task-executor.service';
import { ILoggerPort } from '../infrastructure/logger.port';

/**
 * Application Service för att detektera filändringar och exekvera kommandon
 * Följer Single Responsibility Principle
 */
export class ChangeDetectorService {
  constructor(
    private readonly scanner: TaskScannerService,
    private readonly executor: TaskExecutorService,
    private readonly logger: ILoggerPort
  ) {}

  /**
   * Huvudmetod som detekterar och loggar filändringar
   * Orkestrerar use case enligt DDD Application Service pattern
   */
  async detectAndLogChanges(): Promise<void> {
    try {
      this.logger.info('=== Starting change detection scan ===');

      // Scanna alla tasks
      const tasks = await this.scanner.scanTasks();

      if (tasks.length === 0) {
        this.logger.info('No tasks found to scan');
        return;
      }

      this.logger.info(`Analyzing ${tasks.length} tasks for changes`);

      // Samla alla filer från alla tasks
      const allFiles = tasks.flatMap(task => [...task.files, ...task.lastExecutedFiles]);
      this.logger.info(`Total files to check: ${allFiles.length}`);

      // Hämta modifieringstider för alla filer
      const modificationTimes = await this.scanner.getFileModificationTimes(allFiles);

      // Detektera och exekvera kommando för FÖRSTA task-gruppen med ändringar
      let commandExecuted = false;
      for (const task of tasks) {
        const hasModifications = await this.detectAndExecuteForTask(task, modificationTimes);

        if (hasModifications) {
          commandExecuted = true;
          this.logger.info(`=== Scan completed: Command executed for task [${task.taskId}] ===`);
          break; // Avsluta efter första task-gruppen med ändringar
        }
      }

      if (!commandExecuted) {
        this.logger.info(`=== Scan completed: No changes detected in any task ===`);
      }
    } catch (error) {
      this.logger.error('Error detecting changes', error instanceof Error ? error : undefined);
    }
  }

  /**
   * Detekterar ändringar för en specifik task och exekverar kommando om villkor uppfylls
   * Private helper method
   * Returnerar true om kommando exekverades, annars false
   */
  private async detectAndExecuteForTask(
    task: import('../domain/task-group').TaskGroup,
    modificationTimes: ReadonlyMap<string, Date>
  ): Promise<boolean> {
    const latestExecutedTime = task.getLatestLastExecutedTime(modificationTimes);

    if (latestExecutedTime) {
      this.logger.info(`[${task.taskId}] Latest execution time: ${latestExecutedTime.toISOString()}`);
    } else {
      this.logger.info(`[${task.taskId}] No last-executed file found - all files will be considered modified`);
    }

    // Hämta alla modifierade filer (inkluderar både vanliga filer och .last-executed)
    const allModifiedFiles = task.getModifiedFiles(modificationTimes);

    // Filtrera ut endast vanliga filer (exkludera .last-executed filer)
    const modifiedRegularFiles = allModifiedFiles.filter(file => !file.endsWith('.last-executed') && file.indexOf("temp") < 0);

    if (modifiedRegularFiles.length === 0) {
      this.logger.info(`[${task.taskId}] No modified files (excluding .last-executed files)`);
      return false;
    }

    this.logger.info(`[${task.taskId}] Found ${modifiedRegularFiles.length} modified file(s) (excluding .last-executed)`);

    // Logga alla modifierade vanliga filer
    for (const file of modifiedRegularFiles) {
      const modTime = modificationTimes.get(file);
      const modTimeStr = modTime ? ` (modified: ${modTime.toISOString()})` : '';
      this.logger.info(`  - ${file}${modTimeStr}`);
    }

    // Villkor uppfyllt: vanliga filer är nyare än .last-executed -> kör kommando EN gång
    const lastExecutedFile = task.lastExecutedFiles.length > 0 ? task.lastExecutedFiles[0] : null;

    if (lastExecutedFile) {
      this.logger.info(`[${task.taskId}] Condition met - executing command based on ${lastExecutedFile}`);
      await this.executor.executeForModifiedFile(lastExecutedFile);
      return true;
    }

    this.logger.warn(`[${task.taskId}] Changes detected but no .last-executed file found to execute`);
    return false;
  }
}
