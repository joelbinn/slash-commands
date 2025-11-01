import { TaskScannerService } from './task-scanner.service';
import { IFileSystemPort } from '../infrastructure/file-system.port';

describe('TaskScannerService', () => {
  let mockFileSystem: jest.Mocked<IFileSystemPort>;
  let service: TaskScannerService;

  beforeEach(() => {
    mockFileSystem = {
      readFilesRecursively: jest.fn(),
      getFileModificationTime: jest.fn(),
      isDirectory: jest.fn(),
      exists: jest.fn(),
    };

    service = new TaskScannerService(mockFileSystem, './tasks');
  });

  describe('scanTasks', () => {
    it('should_return_empty_array_when_tasks_directory_does_not_exist', async () => {
      mockFileSystem.exists.mockResolvedValue(false);

      const result = await service.scanTasks();

      expect(result).toEqual([]);
      expect(mockFileSystem.exists).toHaveBeenCalledWith('./tasks');
    });

    it('should_group_files_by_task_id_when_multiple_tasks_exist', async () => {
      mockFileSystem.exists.mockResolvedValue(true);
      mockFileSystem.readFilesRecursively.mockResolvedValue([
        './tasks/task-1/file1.txt',
        './tasks/task-1/file2.txt',
        './tasks/task-1/checkpoint.last-executed',
        './tasks/task-2/file3.txt',
        './tasks/task-2/another.last-executed',
      ]);

      const result = await service.scanTasks();

      expect(result).toHaveLength(2);

      const task1 = result.find(t => t.taskId === 'task-1');
      expect(task1).toBeDefined();
      expect(task1?.files).toContain('./tasks/task-1/file1.txt');
      expect(task1?.files).toContain('./tasks/task-1/file2.txt');
      expect(task1?.lastExecutedFiles).toContain('./tasks/task-1/checkpoint.last-executed');

      const task2 = result.find(t => t.taskId === 'task-2');
      expect(task2).toBeDefined();
      expect(task2?.files).toContain('./tasks/task-2/file3.txt');
      expect(task2?.lastExecutedFiles).toContain('./tasks/task-2/another.last-executed');
    });

    it('should_separate_last_executed_files_from_regular_files', async () => {
      mockFileSystem.exists.mockResolvedValue(true);
      mockFileSystem.readFilesRecursively.mockResolvedValue([
        './tasks/task-1/data.json',
        './tasks/task-1/script.js',
        './tasks/task-1/run.last-executed',
      ]);

      const result = await service.scanTasks();

      expect(result).toHaveLength(1);
      expect(result[0].files).toHaveLength(2);
      expect(result[0].lastExecutedFiles).toHaveLength(1);
      expect(result[0].files).not.toContain('./tasks/task-1/run.last-executed');
    });

    it('should_handle_task_with_no_last_executed_files', async () => {
      mockFileSystem.exists.mockResolvedValue(true);
      mockFileSystem.readFilesRecursively.mockResolvedValue([
        './tasks/task-1/file1.txt',
        './tasks/task-1/file2.txt',
      ]);

      const result = await service.scanTasks();

      expect(result).toHaveLength(1);
      expect(result[0].lastExecutedFiles).toEqual([]);
    });

    it('should_extract_task_id_correctly_from_nested_paths', async () => {
      mockFileSystem.exists.mockResolvedValue(true);
      mockFileSystem.readFilesRecursively.mockResolvedValue([
        './tasks/my-task-123/subdir/file.txt',
      ]);

      const result = await service.scanTasks();

      expect(result).toHaveLength(1);
      expect(result[0].taskId).toBe('my-task-123');
    });
  });

  describe('getFileModificationTimes', () => {
    it('should_return_map_of_file_modification_times', async () => {
      const files = ['file1.txt', 'file2.txt'];
      const date1 = new Date('2025-01-01T10:00:00Z');
      const date2 = new Date('2025-01-01T11:00:00Z');

      mockFileSystem.getFileModificationTime
        .mockResolvedValueOnce(date1)
        .mockResolvedValueOnce(date2);

      const result = await service.getFileModificationTimes(files);

      expect(result.size).toBe(2);
      expect(result.get('file1.txt')).toEqual(date1);
      expect(result.get('file2.txt')).toEqual(date2);
    });

    it('should_handle_empty_file_list', async () => {
      const result = await service.getFileModificationTimes([]);

      expect(result.size).toBe(0);
    });

    it('should_skip_files_that_cannot_be_read', async () => {
      const files = ['file1.txt', 'file2.txt'];
      const date1 = new Date('2025-01-01T10:00:00Z');

      mockFileSystem.getFileModificationTime
        .mockResolvedValueOnce(date1)
        .mockRejectedValueOnce(new Error('File not found'));

      const result = await service.getFileModificationTimes(files);

      expect(result.size).toBe(1);
      expect(result.get('file1.txt')).toEqual(date1);
      expect(result.has('file2.txt')).toBe(false);
    });
  });
});
