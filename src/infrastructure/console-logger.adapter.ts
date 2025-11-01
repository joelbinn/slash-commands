import { ILoggerPort } from './logger.port';

/**
 * Adapter för console-loggning
 */
export class ConsoleLoggerAdapter implements ILoggerPort {
  info(message: string): void {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
  }

  warn(message: string): void {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
  }

  error(message: string, error?: Error): void {
    if (error) {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
    } else {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
    }
  }
}
