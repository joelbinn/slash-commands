import { TaskExecutorService } from './task-executor.service';
import { ICommandExecutorPort } from '../infrastructure/command-executor.port';
import { ILoggerPort } from '../infrastructure/logger.port';
import { TaskCommand } from '../domain/task-command';

describe('TaskExecutorService', () => {
  let mockCommandExecutor: jest.Mocked<ICommandExecutorPort>;
  let mockLogger: jest.Mocked<ILoggerPort>;
  let service: TaskExecutorService;

  beforeEach(() => {
    mockCommandExecutor = {
      execute: jest.fn(),
    };

    mockLogger = {
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    service = new TaskExecutorService(mockCommandExecutor, mockLogger);
  });

  describe('executeTaskCommand', () => {
    it('should_execute_command_and_log_success', async () => {
      const command = new TaskCommand('00001', 'design-ux', 'ta fram UX-design');
      mockCommandExecutor.execute.mockResolvedValue('Command executed successfully');

      await service.executeTaskCommand(command);

      expect(mockCommandExecutor.execute).toHaveBeenCalledWith(
        'gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design'
      );
      expect(mockLogger.info).toHaveBeenCalledWith(
        '[00001] Executing command: gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design'
      );
      expect(mockLogger.info).toHaveBeenCalledWith('[00001] Command completed successfully');
    });

    it('should_log_command_output_when_available', async () => {
      const command = new TaskCommand('task-1', 'test', 'skapa tester');
      mockCommandExecutor.execute.mockResolvedValue('Test output from command');

      await service.executeTaskCommand(command);

      expect(mockLogger.info).toHaveBeenCalledWith('[task-1] Command output: Test output from command');
    });

    it('should_log_error_when_command_execution_fails', async () => {
      const command = new TaskCommand('task-1', 'deploy', 'deploya applikation');
      const error = new Error('Command failed');
      mockCommandExecutor.execute.mockRejectedValue(error);

      await service.executeTaskCommand(command);

      expect(mockLogger.error).toHaveBeenCalledWith(
        '[task-1] Command execution failed',
        error
      );
    });

    it('should_handle_empty_command_output', async () => {
      const command = new TaskCommand('task-1', 'review', 'granska kod');
      mockCommandExecutor.execute.mockResolvedValue('');

      await service.executeTaskCommand(command);

      expect(mockLogger.info).toHaveBeenCalledWith('[task-1] Command completed successfully');
      expect(mockLogger.info).not.toHaveBeenCalledWith(
        expect.stringContaining('Command output:')
      );
    });
  });

  describe('executeForModifiedFile', () => {
    it('should_execute_command_when_file_is_last_executed', async () => {
      const filePath = 'tasks/00001/design-ux.last-executed';
      mockCommandExecutor.execute.mockResolvedValue('Success');

      await service.executeForModifiedFile(filePath);

      expect(mockCommandExecutor.execute).toHaveBeenCalledWith(
        'gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design'
      );
    });

    it('should_not_execute_command_when_file_is_not_last_executed', async () => {
      const filePath = 'tasks/00001/data.json';

      await service.executeForModifiedFile(filePath);

      expect(mockCommandExecutor.execute).not.toHaveBeenCalled();
      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Cannot create command from file: tasks/00001/data.json'
      );
    });

    it('should_not_execute_command_when_file_path_is_invalid', async () => {
      const filePath = 'invalid-path.last-executed';

      await service.executeForModifiedFile(filePath);

      expect(mockCommandExecutor.execute).not.toHaveBeenCalled();
    });
  });
});
