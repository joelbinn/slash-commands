/**
 * Value Object som representerar ett task-kommando
 * Immutable enligt funktionell programmeringsstil
 */
export interface ITaskCommand {
  readonly taskId: string;
  readonly action: string;
  readonly description: string;
}

export class TaskCommand implements ITaskCommand {
  constructor(
    public readonly taskId: string,
    public readonly action: string,
    public readonly description: string
  ) {
    if (!taskId || taskId.trim().length === 0) {
      throw new Error('Task ID cannot be empty');
    }
    if (!action || action.trim().length === 0) {
      throw new Error('Action cannot be empty');
    }
    if (!description || description.trim().length === 0) {
      throw new Error('Description cannot be empty');
    }
  }

  /**
   * Bygger shell-kommandot baserat på taskId, action och description
   * Pure function som returnerar kommandosträngen
   */
  buildCommand(): string {
    //return `gemini --model gemini-2.5-flash -y /auto-agent:${this.action} ${this.description}`;
    return `
      gemini --model gemini-2.5-flash -y /auto-agent:refine-requirements &&
      gemini --model gemini-2.5-flash -y /auto-agent:review-requirements &&
      gemini --model gemini-2.5-flash -y /auto-agent:design-ux &&
    `;
  }

  /**
   * Skapar ett TaskCommand från en filsökväg
   * Extraherar taskId och action från filnamnet
   */
  static fromFilePath(filePath: string): TaskCommand | null {
    // Extrahera task-ID från sökvägen
    const taskIdMatch = filePath.match(/tasks\/([^\/]+)\//);
    if (!taskIdMatch) {
      return null;
    }
    const taskId = taskIdMatch[1];

    // Extrahera action från filnamnet (t.ex. "design-ux.last-executed" -> "design-ux")
    const fileNameMatch = filePath.match(/\/([^\/]+)\.last-executed$/);
    if (!fileNameMatch) {
      return null;
    }
    const action = fileNameMatch[1];

    // Bygg description från action (konvertera kebab-case till läsbar text)
    const description = TaskCommand.actionToDescription(action);

    return new TaskCommand(taskId, action, description);
  }

  /**
   * Konverterar action-namn till läsbar beskrivning
   * Pure function
   */
  private static actionToDescription(action: string): string {
    // Konvertera "design-ux" till "ta fram UX-design"
    const actionDescriptions: Record<string, string> = {
      'design-ux': 'ta fram UX-design',
      'review-requirements': 'granska krav',
      'refine-requirements': 'förfina krav',
    };

    return actionDescriptions[action] || `utför ${action.replace(/-/g, ' ')}`;
  }
}
