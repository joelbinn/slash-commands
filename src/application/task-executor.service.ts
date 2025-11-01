import { ICommandExecutorPort } from '../infrastructure/command-executor.port';
import { ILoggerPort } from '../infrastructure/logger.port';
import { TaskCommand } from '../domain/task-command';

/**
 * Application Service för att exekvera task-kommandon
 * Ansvarar för att orkestreras kommandoexekvering baserat på filändringar
 */
export class TaskExecutorService {
  constructor(
    private readonly commandExecutor: ICommandExecutorPort,
    private readonly logger: ILoggerPort
  ) {}

  /**
   * Exekverar ett TaskCommand
   */
  async executeTaskCommand(command: TaskCommand): Promise<void> {
    const commandString = command.buildCommand();

    try {
      this.logger.info(`[${command.taskId}] Executing command: ${commandString}`);

      const output = await this.commandExecutor.execute(commandString);

      this.logger.info(`[${command.taskId}] Command completed successfully`);

      if (output && output.trim().length > 0) {
        this.logger.info(`[${command.taskId}] Command output: ${output.trim()}`);
      }
    } catch (error) {
      this.logger.error(
        `[${command.taskId}] Command execution failed`,
        error instanceof Error ? error : undefined
      );
    }
  }

  /**
   * Skapar och exekverar kommando från en modifierad filsökväg
   */
  async executeForModifiedFile(filePath: string): Promise<void> {
    const command = TaskCommand.fromFilePath(filePath);

    if (!command) {
      this.logger.warn(`Cannot create command from file: ${filePath}`);
      return;
    }

    await this.executeTaskCommand(command);
  }
}
