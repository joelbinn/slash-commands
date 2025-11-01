import { TaskCommand } from './task-command';

describe('TaskCommand', () => {
  describe('constructor', () => {
    it('should_create_task_command_when_valid_parameters_provided', () => {
      const command = new TaskCommand('task-1', 'design-ux', 'ta fram UX-design');

      expect(command.taskId).toBe('task-1');
      expect(command.action).toBe('design-ux');
      expect(command.description).toBe('ta fram UX-design');
    });

    it('should_throw_error_when_task_id_is_empty', () => {
      expect(() => new TaskCommand('', 'design-ux', 'ta fram UX-design')).toThrow(
        'Task ID cannot be empty'
      );
    });

    it('should_throw_error_when_action_is_empty', () => {
      expect(() => new TaskCommand('task-1', '', 'ta fram UX-design')).toThrow(
        'Action cannot be empty'
      );
    });

    it('should_throw_error_when_description_is_empty', () => {
      expect(() => new TaskCommand('task-1', 'design-ux', '')).toThrow(
        'Description cannot be empty'
      );
    });
  });

  describe('buildCommand', () => {
    it('should_build_correct_gemini_command', () => {
      const command = new TaskCommand('00001', 'design-ux', 'ta fram UX-design');

      const result = command.buildCommand();

      expect(result).toBe('gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design');
    });

    it('should_handle_different_actions_and_descriptions', () => {
      const command = new TaskCommand('task-2', 'implement', 'implementera funktionalitet');

      const result = command.buildCommand();

      expect(result).toBe(
        'gemini --model gemini-2.5-flash -y /auto-agent:implement implementera funktionalitet'
      );
    });
  });

  describe('fromFilePath', () => {
    it('should_create_command_from_last_executed_file_path', () => {
      const filePath = 'tasks/00001/design-ux.last-executed';

      const command = TaskCommand.fromFilePath(filePath);

      expect(command).not.toBeNull();
      expect(command?.taskId).toBe('00001');
      expect(command?.action).toBe('design-ux');
      expect(command?.description).toBe('ta fram UX-design');
    });

    it('should_create_command_from_absolute_path', () => {
      const filePath = './tasks/task-1/design-ux.last-executed';

      const command = TaskCommand.fromFilePath(filePath);

      expect(command).not.toBeNull();
      expect(command?.taskId).toBe('task-1');
      expect(command?.action).toBe('design-ux');
    });

    it('should_return_null_when_path_does_not_contain_task_id', () => {
      const filePath = 'design-ux.last-executed';

      const command = TaskCommand.fromFilePath(filePath);

      expect(command).toBeNull();
    });

    it('should_return_null_when_file_is_not_last_executed', () => {
      const filePath = 'tasks/00001/design-ux.txt';

      const command = TaskCommand.fromFilePath(filePath);

      expect(command).toBeNull();
    });

    it('should_handle_known_action_types', () => {
      const testCases = [
        { path: 'tasks/t1/design-ux.last-executed', action: 'design-ux', desc: 'ta fram UX-design' },
        { path: 'tasks/t1/implement.last-executed', action: 'implement', desc: 'implementera funktionalitet' },
        { path: 'tasks/t1/test.last-executed', action: 'test', desc: 'skapa tester' },
        { path: 'tasks/t1/deploy.last-executed', action: 'deploy', desc: 'deploya applikation' },
        { path: 'tasks/t1/review.last-executed', action: 'review', desc: 'granska kod' },
      ];

      testCases.forEach(({ path, action, desc }) => {
        const command = TaskCommand.fromFilePath(path);
        expect(command?.action).toBe(action);
        expect(command?.description).toBe(desc);
      });
    });

    it('should_generate_description_for_unknown_action', () => {
      const filePath = 'tasks/t1/custom-action.last-executed';

      const command = TaskCommand.fromFilePath(filePath);

      expect(command?.action).toBe('custom-action');
      expect(command?.description).toBe('utför custom action');
    });
  });

  describe('buildCommand with fromFilePath', () => {
    it('should_build_correct_command_from_file_path', () => {
      const filePath = 'tasks/00001/design-ux.last-executed';

      const command = TaskCommand.fromFilePath(filePath);
      const result = command?.buildCommand();

      expect(result).toBe('gemini --model gemini-2.5-flash -y /auto-agent:design-ux ta fram UX-design');
    });
  });
});
