import { IFileSystemPort } from '../infrastructure/file-system.port';
import { ILoggerPort } from '../infrastructure/logger.port';
import { TaskGroup } from '../domain/task-group';

/**
 * Application Service för att scanna och gruppera task-filer
 * Ansvarar för use case-orkestrering enligt DDD
 */
export class TaskScannerService {
  constructor(
    private readonly fileSystem: IFileSystemPort,
    private readonly tasksBasePath: string,
    private readonly logger?: ILoggerPort
  ) {}

  /**
   * Scannar tasks-katalogen och grupperar filer per task-ID
   */
  async scanTasks(): Promise<ReadonlyArray<TaskGroup>> {
    this.logger?.info(`Scanning tasks directory: ${this.tasksBasePath}`);

    const exists = await this.fileSystem.exists(this.tasksBasePath);

    if (!exists) {
      this.logger?.warn(`Tasks directory does not exist: ${this.tasksBasePath}`);
      return [];
    }

    const allFiles = await this.fileSystem.readFilesRecursively(this.tasksBasePath);
    this.logger?.info(`Found ${allFiles.length} total files in tasks directory: ${allFiles}`);

    // Gruppera filer per task-ID
    const taskMap = this.groupFilesByTaskId(allFiles);
    this.logger?.info(`Grouped files into ${taskMap.size} tasks`);

    // Skapa TaskGroup objekt för varje task
    const taskGroups = Array.from(taskMap.entries()).map(([taskId, files]) => {
      const lastExecutedFiles = files.filter(f => this.isLastExecutedFile(f));
      const regularFiles = files.filter(f => !this.isLastExecutedFile(f));

      this.logger?.info(`Task [${taskId}]: ${regularFiles.length} files, ${lastExecutedFiles.length} last-executed files`);

      return new TaskGroup(taskId, regularFiles, lastExecutedFiles);
    });

    return taskGroups;
  }

  /**
   * Hämtar modifieringstider för en lista av filer
   * Funktionell approach: returnerar immutable Map
   */
  async getFileModificationTimes(files: ReadonlyArray<string>): Promise<ReadonlyMap<string, Date>> {
    this.logger?.info(`Fetching modification times for ${files.length} files`);

    const entries = await Promise.all(
      files.map(async (file) => {
        try {
          const modTime = await this.fileSystem.getFileModificationTime(file);
          this.logger?.info(`  ${file}: ${modTime.toISOString()}`);
          return [file, modTime] as const;
        } catch (error) {
          // Skippa filer som inte kan läsas
          this.logger?.warn(`  Failed to read modification time for: ${file}`);
          return null;
        }
      })
    );

    // Filtrera bort null-värden och skapa Map
    const validEntries = entries.filter((entry): entry is [string, Date] => entry !== null);
    this.logger?.info(`Successfully read ${validEntries.length} file modification times`);

    return new Map(validEntries);
  }

  /**
   * Grupperar filer per task-ID baserat på katalogsökväg
   * Pure function som returnerar immutable struktur
   */
  private groupFilesByTaskId(files: ReadonlyArray<string>): ReadonlyMap<string, string[]> {
    const taskMap = new Map<string, string[]>();

    for (const file of files) {
      const taskId = this.extractTaskId(file);

      if (taskId) {
        const existing = taskMap.get(taskId) || [];
        taskMap.set(taskId, [...existing, file]);
      }
    }

    return taskMap;
  }

  /**
   * Extraherar task-ID från filsökväg
   * Pure function
   */
  private extractTaskId(filePath: string): string | null {
    // Normalisera sökväg för cross-platform support
    const normalized = filePath.replace(/\\/g, '/');

    // Matcha mönstret ./tasks/{taskId}/...
    const match = normalized.match(/tasks\/([^\/]+)\//);

    return match ? match[1] : null;
  }

  /**
   * Kontrollerar om en fil är en last-executed fil
   * Pure function
   */
  private isLastExecutedFile(filePath: string): boolean {
    return filePath.endsWith('.last-executed');
  }
}
