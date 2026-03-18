import { CommandInvoker } from '../../patterns/command/Command';

describe('Command Pattern - CLI Commands', () => {
  let invoker: CommandInvoker;
  let executionLog: string[];

  beforeEach(() => {
    invoker = new CommandInvoker();
    executionLog = [];
  });

  it('should register and execute commands', async () => {
    const testCommand = {
      execute: async () => {
        executionLog.push('executed');
      }
    };

    invoker.register('test', testCommand);
    await invoker.execute('test');

    expect(executionLog).toContain('executed');
  });

  it('should throw error for unknown command', async () => {
    await expect(invoker.execute('unknown')).rejects.toThrow('Unknown command');
  });

  it('should list available commands', () => {
    const cmd1 = { execute: async () => {} };
    const cmd2 = { execute: async () => {} };

    invoker.register('cmd1', cmd1);
    invoker.register('cmd2', cmd2);

    const commands = invoker.getAvailableCommands();
    expect(commands).toContain('cmd1');
    expect(commands).toContain('cmd2');
  });

  it('should execute multiple commands independently', async () => {
    const cmd1 = {
      execute: async () => {
        executionLog.push('cmd1');
      }
    };

    const cmd2 = {
      execute: async () => {
        executionLog.push('cmd2');
      }
    };

    invoker.register('cmd1', cmd1);
    invoker.register('cmd2', cmd2);

    await invoker.execute('cmd1');
    await invoker.execute('cmd2');

    expect(executionLog).toEqual(['cmd1', 'cmd2']);
  });
});
