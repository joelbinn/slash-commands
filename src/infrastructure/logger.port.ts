/**
 * Port för loggning enligt hexagonal arkitektur
 */
export interface ILoggerPort {
  info(message: string): void;
  warn(message: string): void;
  error(message: string, error?: Error): void;
}
