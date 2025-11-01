import * as fs from 'fs/promises';
import * as path from 'path';
import { IFileSystemPort } from './file-system.port';

/**
 * Adapter för Node.js filsystem enligt hexagonal arkitektur
 */
export class NodeFileSystemAdapter implements IFileSystemPort {
  async readFilesRecursively(basePath: string): Promise<ReadonlyArray<string>> {
    const files: string[] = [];

    const readDirectory = async (currentPath: string): Promise<void> => {
      const entries = await fs.readdir(currentPath, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = path.join(currentPath, entry.name);

        if (entry.isDirectory()) {
          await readDirectory(fullPath);
        } else {
          files.push(fullPath);
        }
      }
    };

    await readDirectory(basePath);
    return files;
  }

  async getFileModificationTime(filePath: string): Promise<Date> {
    const stats = await fs.stat(filePath);
    return stats.mtime;
  }

  async isDirectory(path: string): Promise<boolean> {
    try {
      const stats = await fs.stat(path);
      return stats.isDirectory();
    } catch {
      return false;
    }
  }

  async exists(path: string): Promise<boolean> {
    try {
      await fs.access(path);
      return true;
    } catch {
      return false;
    }
  }
}
