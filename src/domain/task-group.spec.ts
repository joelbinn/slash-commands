import { TaskGroup } from './task-group';

describe('TaskGroup', () => {
  describe('constructor', () => {
    it('should_create_task_group_when_valid_parameters_provided', () => {
      const taskGroup = new TaskGroup(
        'task-1',
        ['file1.txt', 'file2.txt'],
        ['checkpoint.last-executed']
      );

      expect(taskGroup.taskId).toBe('task-1');
      expect(taskGroup.files).toEqual(['file1.txt', 'file2.txt']);
      expect(taskGroup.lastExecutedFiles).toEqual(['checkpoint.last-executed']);
    });

    it('should_throw_error_when_task_id_is_empty', () => {
      expect(() => new TaskGroup('', [], [])).toThrow('Task ID cannot be empty');
    });

    it('should_throw_error_when_task_id_is_whitespace', () => {
      expect(() => new TaskGroup('   ', [], [])).toThrow('Task ID cannot be empty');
    });

    it('should_create_task_group_when_no_files_provided', () => {
      const taskGroup = new TaskGroup('task-1', [], []);

      expect(taskGroup.files).toEqual([]);
      expect(taskGroup.lastExecutedFiles).toEqual([]);
    });
  });

  describe('getLatestLastExecutedTime', () => {
    it('should_return_null_when_no_last_executed_files', () => {
      const taskGroup = new TaskGroup('task-1', ['file1.txt'], []);
      const modTimes = new Map<string, Date>();

      expect(taskGroup.getLatestLastExecutedTime(modTimes)).toBeNull();
    });

    it('should_return_latest_time_from_multiple_last_executed_files', () => {
      const taskGroup = new TaskGroup(
        'task-1',
        ['file1.txt'],
        ['checkpoint1.last-executed', 'checkpoint2.last-executed', 'checkpoint3.last-executed']
      );

      const modTimes = new Map<string, Date>([
        ['checkpoint1.last-executed', new Date('2025-01-01T10:00:00Z')],
        ['checkpoint2.last-executed', new Date('2025-01-01T12:00:00Z')], // senaste
        ['checkpoint3.last-executed', new Date('2025-01-01T11:00:00Z')],
      ]);

      const result = taskGroup.getLatestLastExecutedTime(modTimes);

      expect(result).toEqual(new Date('2025-01-01T12:00:00Z'));
    });

    it('should_return_null_when_no_modification_times_available', () => {
      const taskGroup = new TaskGroup('task-1', ['file1.txt'], ['checkpoint.last-executed']);
      const modTimes = new Map<string, Date>();

      expect(taskGroup.getLatestLastExecutedTime(modTimes)).toBeNull();
    });

    it('should_ignore_last_executed_files_without_modification_time', () => {
      const taskGroup = new TaskGroup(
        'task-1',
        ['file1.txt'],
        ['checkpoint1.last-executed', 'checkpoint2.last-executed']
      );

      const modTimes = new Map<string, Date>([
        ['checkpoint1.last-executed', new Date('2025-01-01T10:00:00Z')],
        // checkpoint2.last-executed saknas
      ]);

      const result = taskGroup.getLatestLastExecutedTime(modTimes);

      expect(result).toEqual(new Date('2025-01-01T10:00:00Z'));
    });
  });

  describe('getModifiedFiles', () => {
    it('should_return_all_files_when_no_last_executed_time', () => {
      const taskGroup = new TaskGroup('task-1', ['file1.txt', 'file2.txt'], []);
      const modTimes = new Map<string, Date>();

      const modifiedFiles = taskGroup.getModifiedFiles(modTimes);

      expect(modifiedFiles).toEqual(['file1.txt', 'file2.txt']);
    });

    it('should_return_files_modified_after_last_executed_time', () => {
      const lastExecutedTime = new Date('2025-01-01T10:00:00Z');
      const modTimes = new Map<string, Date>([
        ['file1.txt', new Date('2025-01-01T09:00:00Z')], // före
        ['file2.txt', new Date('2025-01-01T11:00:00Z')], // efter
        ['file3.txt', new Date('2025-01-01T12:00:00Z')], // efter
      ]);

      const taskGroup = new TaskGroup(
        'task-1',
        ['file1.txt', 'file2.txt', 'file3.txt'],
        ['checkpoint.last-executed']
      );

      // Mock getLatestLastExecutedTime
      jest.spyOn(taskGroup, 'getLatestLastExecutedTime').mockReturnValue(lastExecutedTime);

      const modifiedFiles = taskGroup.getModifiedFiles(modTimes);

      expect(modifiedFiles).toEqual(['file2.txt', 'file3.txt']);
    });

    it('should_return_empty_array_when_no_files_modified_after_last_executed', () => {
      const lastExecutedTime = new Date('2025-01-01T10:00:00Z');
      const modTimes = new Map<string, Date>([
        ['file1.txt', new Date('2025-01-01T09:00:00Z')],
        ['file2.txt', new Date('2025-01-01T08:00:00Z')],
      ]);

      const taskGroup = new TaskGroup('task-1', ['file1.txt', 'file2.txt'], ['checkpoint.last-executed']);

      jest.spyOn(taskGroup, 'getLatestLastExecutedTime').mockReturnValue(lastExecutedTime);

      const modifiedFiles = taskGroup.getModifiedFiles(modTimes);

      expect(modifiedFiles).toEqual([]);
    });

    it('should_exclude_files_without_modification_time_in_map', () => {
      const lastExecutedTime = new Date('2025-01-01T10:00:00Z');
      const modTimes = new Map<string, Date>([
        ['file1.txt', new Date('2025-01-01T11:00:00Z')],
        // file2.txt saknas i map
      ]);

      const taskGroup = new TaskGroup('task-1', ['file1.txt', 'file2.txt'], ['checkpoint.last-executed']);

      jest.spyOn(taskGroup, 'getLatestLastExecutedTime').mockReturnValue(lastExecutedTime);

      const modifiedFiles = taskGroup.getModifiedFiles(modTimes);

      expect(modifiedFiles).toEqual(['file1.txt']);
    });
  });
});
