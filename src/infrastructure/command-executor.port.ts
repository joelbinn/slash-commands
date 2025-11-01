/**
 * Port för kommandoexekvering enligt hexagonal arkitektur
 */
export interface ICommandExecutorPort {
  /**
   * Exekverar ett shell-kommando
   * @param command Kommandot att köra
   * @returns Promise som resolvar till kommandots output
   */
  execute(command: string): Promise<string>;
}
