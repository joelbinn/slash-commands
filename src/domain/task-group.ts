/**
 * Value Object som representerar en grupp av filer för ett specifikt task-ID
 * Immutable enligt funktionell programmeringsstil
 */
export interface ITaskGroup {
  readonly taskId: string;
  readonly files: ReadonlyArray<string>;
  readonly lastExecutedFiles: ReadonlyArray<string>;
}

export class TaskGroup implements ITaskGroup {
  constructor(
    public readonly taskId: string,
    public readonly files: ReadonlyArray<string>,
    public readonly lastExecutedFiles: ReadonlyArray<string>
  ) {
    if (!taskId || taskId.trim().length === 0) {
      throw new Error('Task ID cannot be empty');
    }
  }

  /**
   * Får den senaste ändringstiden från last-executed filer
   */
  getLatestLastExecutedTime(fileModificationTimes: ReadonlyMap<string, Date>): Date | null {
    if (this.lastExecutedFiles.length === 0) {
      return null;
    }

    const times = this.lastExecutedFiles
      .map(file => fileModificationTimes.get(file))
      .filter((time): time is Date => time !== undefined);

    return times.length > 0
      ? new Date(Math.max(...times.map(t => t.getTime())))
      : null;
  }

  /**
   * Filtrerar filer som är ändrade efter last-executed tid
   */
  getModifiedFiles(fileModificationTimes: ReadonlyMap<string, Date>): ReadonlyArray<string> {
    const latestExecutedTime = this.getLatestLastExecutedTime(fileModificationTimes);

    if (!latestExecutedTime) {
      return this.files;
    }

    return this.files.filter(file => {
      const modTime = fileModificationTimes.get(file);
      return modTime && modTime > latestExecutedTime;
    });
  }
}
