import { ChangeDetectorService } from './change-detector.service';
import { TaskScannerService } from './task-scanner.service';
import { TaskExecutorService } from './task-executor.service';
import { ILoggerPort } from '../infrastructure/logger.port';
import { TaskGroup } from '../domain/task-group';

describe('ChangeDetectorService', () => {
  let mockScanner: jest.Mocked<TaskScannerService>;
  let mockExecutor: jest.Mocked<TaskExecutorService>;
  let mockLogger: jest.Mocked<ILoggerPort>;
  let service: ChangeDetectorService;

  beforeEach(() => {
    mockScanner = {
      scanTasks: jest.fn(),
      getFileModificationTimes: jest.fn(),
    } as any;

    mockExecutor = {
      executeForModifiedFile: jest.fn(),
      executeTaskCommand: jest.fn(),
    } as any;

    mockLogger = {
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    service = new ChangeDetectorService(mockScanner, mockExecutor, mockLogger);
  });

  describe('detectAndLogChanges', () => {
    it('should_log_info_when_no_tasks_found', async () => {
      mockScanner.scanTasks.mockResolvedValue([]);

      await service.detectAndLogChanges();

      expect(mockLogger.info).toHaveBeenCalledWith('No tasks found to scan');
    });

    it('should_execute_command_for_first_task_with_changes_and_stop', async () => {
      const task1 = new TaskGroup(
        'task-1',
        ['file1.txt', 'file2.txt'],
        ['checkpoint.last-executed']
      );

      const task2 = new TaskGroup('task-2', ['file3.txt'], ['run.last-executed']);

      mockScanner.scanTasks.mockResolvedValue([task1, task2]);

      const modTimes = new Map<string, Date>([
        ['file1.txt', new Date('2025-01-01T11:00:00Z')],
        ['file2.txt', new Date('2025-01-01T12:00:00Z')],
        ['file3.txt', new Date('2025-01-01T13:00:00Z')],
      ]);

      mockScanner.getFileModificationTimes.mockResolvedValue(modTimes);

      // Mock getModifiedFiles för båda tasks
      jest.spyOn(task1, 'getModifiedFiles').mockReturnValue(['file2.txt']);
      jest.spyOn(task2, 'getModifiedFiles').mockReturnValue(['file3.txt']);

      await service.detectAndLogChanges();

      expect(mockLogger.info).toHaveBeenCalledWith('Analyzing 2 tasks for changes');
      expect(mockLogger.info).toHaveBeenCalledWith(expect.stringContaining('- file2.txt'));
      // Task-2 ska INTE processas eftersom vi stoppar efter task-1
      expect(mockLogger.info).not.toHaveBeenCalledWith(expect.stringContaining('- file3.txt'));
      expect(mockLogger.info).toHaveBeenCalledWith(expect.stringContaining('Command executed for task [task-1]'));
    });

    it('should_not_log_when_no_files_modified', async () => {
      const task1 = new TaskGroup('task-1', ['file1.txt'], ['checkpoint.last-executed']);

      mockScanner.scanTasks.mockResolvedValue([task1]);
      mockScanner.getFileModificationTimes.mockResolvedValue(new Map());

      jest.spyOn(task1, 'getModifiedFiles').mockReturnValue([]);

      await service.detectAndLogChanges();

      expect(mockLogger.info).toHaveBeenCalledWith('Analyzing 1 tasks for changes');
      expect(mockLogger.info).toHaveBeenCalledWith('[task-1] No modified files (excluding .last-executed files)');
    });

    it('should_handle_multiple_modified_files_in_same_task', async () => {
      const task1 = new TaskGroup(
        'task-1',
        ['file1.txt', 'file2.txt', 'file3.txt'],
        ['checkpoint.last-executed']
      );

      mockScanner.scanTasks.mockResolvedValue([task1]);

      const modTimes = new Map<string, Date>([
        ['file1.txt', new Date('2025-01-01T11:00:00Z')],
        ['file2.txt', new Date('2025-01-01T12:00:00Z')],
        ['file3.txt', new Date('2025-01-01T13:00:00Z')],
      ]);

      mockScanner.getFileModificationTimes.mockResolvedValue(modTimes);

      jest.spyOn(task1, 'getModifiedFiles').mockReturnValue(['file1.txt', 'file2.txt', 'file3.txt']);

      await service.detectAndLogChanges();

      expect(mockLogger.info).toHaveBeenCalledWith(expect.stringContaining('- file1.txt'));
      expect(mockLogger.info).toHaveBeenCalledWith(expect.stringContaining('- file2.txt'));
      expect(mockLogger.info).toHaveBeenCalledWith(expect.stringContaining('- file3.txt'));
    });

    it('should_log_error_when_scanner_fails', async () => {
      const error = new Error('Scanner failed');
      mockScanner.scanTasks.mockRejectedValue(error);

      await service.detectAndLogChanges();

      expect(mockLogger.error).toHaveBeenCalledWith('Error detecting changes', error);
    });

    it('should_log_error_when_getting_modification_times_fails', async () => {
      const task1 = new TaskGroup('task-1', ['file1.txt'], []);

      mockScanner.scanTasks.mockResolvedValue([task1]);

      const error = new Error('Failed to get modification times');
      mockScanner.getFileModificationTimes.mockRejectedValue(error);

      await service.detectAndLogChanges();

      expect(mockLogger.error).toHaveBeenCalledWith('Error detecting changes', error);
    });
  });
});
