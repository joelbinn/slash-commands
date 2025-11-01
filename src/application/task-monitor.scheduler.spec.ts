import { TaskMonitorScheduler } from './task-monitor.scheduler';
import { ChangeDetectorService } from './change-detector.service';

describe('TaskMonitorScheduler', () => {
  let mockChangeDetector: jest.Mocked<ChangeDetectorService>;
  let scheduler: TaskMonitorScheduler;

  beforeEach(() => {
    mockChangeDetector = {
      detectAndLogChanges: jest.fn(),
    } as any;

    scheduler = new TaskMonitorScheduler(mockChangeDetector);

    // Clear all timers before each test
    jest.clearAllTimers();
  });

  afterEach(() => {
    scheduler.stop();
    jest.clearAllTimers();
  });

  describe('start', () => {
    it('should_execute_change_detection_immediately_when_started', async () => {
      mockChangeDetector.detectAndLogChanges.mockResolvedValue();

      await scheduler.start();

      expect(mockChangeDetector.detectAndLogChanges).toHaveBeenCalledTimes(1);
    });

    it('should_not_start_multiple_intervals_when_called_multiple_times', async () => {
      mockChangeDetector.detectAndLogChanges.mockResolvedValue();

      await scheduler.start();
      await scheduler.start();
      await scheduler.start();

      expect(mockChangeDetector.detectAndLogChanges).toHaveBeenCalledTimes(1);
    });
  });

  describe('stop', () => {
    it('should_clear_interval_when_stopped', async () => {
      mockChangeDetector.detectAndLogChanges.mockResolvedValue();

      await scheduler.start();
      scheduler.stop();

      // Verifiera att interval är stoppad genom att kolla isRunning
      expect(scheduler.isRunning()).toBe(false);
    });

    it('should_be_safe_to_call_stop_when_not_running', () => {
      expect(() => scheduler.stop()).not.toThrow();
    });
  });

  describe('isRunning', () => {
    it('should_return_false_initially', () => {
      expect(scheduler.isRunning()).toBe(false);
    });

    it('should_return_true_when_running', async () => {
      mockChangeDetector.detectAndLogChanges.mockResolvedValue();

      await scheduler.start();

      expect(scheduler.isRunning()).toBe(true);
    });

    it('should_return_false_after_stopped', async () => {
      mockChangeDetector.detectAndLogChanges.mockResolvedValue();

      await scheduler.start();
      scheduler.stop();

      expect(scheduler.isRunning()).toBe(false);
    });
  });

  describe('getIntervalMs', () => {
    it('should_return_default_interval_of_60000ms', () => {
      expect(scheduler.getIntervalMs()).toBe(60000);
    });

    it('should_return_custom_interval_when_provided', () => {
      const customScheduler = new TaskMonitorScheduler(mockChangeDetector, 5000);

      expect(customScheduler.getIntervalMs()).toBe(5000);
    });
  });
});
