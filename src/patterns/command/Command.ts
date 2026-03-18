// Command Pattern: Encapsulate CLI commands as objects

export interface Command {
  execute(): Promise<void>;
}

export class CommandInvoker {
  private commands: Map<string, Command> = new Map();

  register(name: string, command: Command): void {
    this.commands.set(name, command);
  }

  async execute(name: string): Promise<void> {
    const command = this.commands.get(name);
    if (!command) {
      throw new Error(`Unknown command: ${name}`);
    }
    await command.execute();
  }

  getAvailableCommands(): string[] {
    return Array.from(this.commands.keys());
  }
}
