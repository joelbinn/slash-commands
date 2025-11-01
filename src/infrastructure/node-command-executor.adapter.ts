import { exec } from 'child_process';
import { promisify } from 'util';
import { ICommandExecutorPort } from './command-executor.port';

const execPromise = promisify(exec);

/**
 * Adapter för Node.js kommandoexekvering
 */
export class NodeCommandExecutorAdapter implements ICommandExecutorPort {
  async execute(command: string): Promise<string> {
    try {
      const { stdout, stderr } = await execPromise(command);

      if (stderr) {
        console.warn(`Command stderr: ${stderr}`);
      }

      return stdout;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      throw new Error(`Command execution failed: ${errorMessage}`);
    }
  }
}
