/**
 * Port för filsystemoperationer enligt hexagonal arkitektur
 * Möjliggör testning och utbytbarhet av filsystemimplementation
 */
export interface IFileSystemPort {
  /**
   * Läser alla filer rekursivt från en katalog
   */
  readFilesRecursively(basePath: string): Promise<ReadonlyArray<string>>;

  /**
   * Hämtar modifieringstid för en fil
   */
  getFileModificationTime(filePath: string): Promise<Date>;

  /**
   * Kontrollerar om en sökväg är en katalog
   */
  isDirectory(path: string): Promise<boolean>;

  /**
   * Kontrollerar om en sökväg existerar
   */
  exists(path: string): Promise<boolean>;
}
