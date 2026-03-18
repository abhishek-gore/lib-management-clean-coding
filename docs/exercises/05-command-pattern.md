# Exercise 5: Command Pattern

## 🎯 Learning Objective

Learn to eliminate giant switch statements by encapsulating requests as objects.

## 🚨 The Problem

Look at `src/cli/CLI.ts`:

```typescript
switch (command) {
  case 'add-book':
    await this.handleAddBook();
    break;
  
  case 'borrow':
    await this.handleBorrow();
    break;
  
  case 'return':
    await this.handleReturn();
    break;
  
  case 'list-books':
    this.handleListBooks();
    break;
  
  // ... more cases
  
  default:
    console.error(`Unknown command: ${command}`);
}
```

**Issues:**
1. **Giant switch statement** - Grows with every new command
2. **Violates Open/Closed Principle** - Must modify switch to add commands
3. **No command history** - Can't undo/redo
4. **No command queuing** - Can't batch or schedule commands
5. **Hard to test** - Must test entire CLI class

## 🔍 Why This Is Bad

### Maintenance Nightmare
Every new command requires:
- Adding a case to the switch
- Adding a handler method
- Modifying the help text
- Risk of merge conflicts in teams

### Violates SOLID Principles
- **Single Responsibility**: CLI class handles all commands
- **Open/Closed**: Not open for extension

### No Flexibility
Can't:
- Queue commands for later execution
- Implement undo/redo
- Log command history
- Execute commands remotely

## 💡 The Solution: Command Pattern

**Command Pattern** encapsulates requests as objects, allowing you to:
- Parameterize clients with different requests
- Queue or log requests
- Support undoable operations

### Structure:
```
Command (interface)
├── AddBookCommand
├── BorrowBookCommand
├── ReturnBookCommand
└── ListBooksCommand

CommandInvoker
└── Executes commands
```

### Benefits:
- Each command is a separate class
- Easy to add new commands
- Can implement undo/redo
- Can queue/schedule commands
- Easy to test each command

## 📝 Your Task

### Step 1: Define Command Interface

Create `src/commands/Command.ts`:

```typescript
export interface Command {
  execute(): Promise<void>;
}

export interface UndoableCommand extends Command {
  undo(): Promise<void>;
}
```

### Step 2: Create Command Invoker

Create `src/commands/CommandInvoker.ts`:

```typescript
export class CommandInvoker {
  private commands: Map<string, Command> = new Map();

  register(name: string, command: Command): void {
    // TODO: Register command
  }

  async execute(name: string): Promise<void> {
    // TODO: Find and execute command
  }

  getAvailableCommands(): string[] {
    // TODO: Return list of registered commands
  }
}
```

### Step 3: Implement Concrete Commands

Create command classes for each CLI operation:

**Example: AddBookCommand**
```typescript
export class AddBookCommand implements Command {
  constructor(
    private libraryManager: LibraryManager,
    private inputReader: InputReader
  ) {}

  async execute(): Promise<void> {
    console.log('\n📚 Add New Book\n');
    
    const title = await this.inputReader.read('Book title: ');
    const author = await this.inputReader.read('Author: ');
    const isbn = await this.inputReader.read('ISBN: ');

    this.libraryManager.addBook(title, author, isbn);
  }
}
```

Create similar commands for:
- `BorrowBookCommand`
- `ReturnBookCommand`
- `ListBooksCommand`
- `RegisterMemberCommand`
- `ListMembersCommand`
- `HelpCommand`

### Step 4: Refactor CLI

Replace switch statement with command invoker:

```typescript
export class CLI {
  private invoker = new CommandInvoker();

  constructor() {
    this.registerCommands();
  }

  private registerCommands(): void {
    this.invoker.register('add-book', new AddBookCommand(...));
    this.invoker.register('borrow', new BorrowBookCommand(...));
    // ... register all commands
  }

  async run(): Promise<void> {
    const args = process.argv.slice(2);
    const command = args[0];

    try {
      await this.invoker.execute(command);
    } catch (error) {
      console.error(`Error: ${error.message}`);
    }
  }
}
```

### Step 5: Add Command History (Bonus)

Create `src/commands/CommandHistory.ts`:

```typescript
export class CommandHistory {
  private history: Command[] = [];
  private undoStack: UndoableCommand[] = [];

  execute(command: Command): Promise<void> {
    // TODO: Execute and add to history
  }

  undo(): Promise<void> {
    // TODO: Undo last command
  }

  getHistory(): Command[] {
    // TODO: Return command history
  }
}
```

## ✅ Verification

Your refactoring is successful when:

1. ✓ No switch statement in CLI
2. ✓ Each command is a separate class
3. ✓ Easy to add new commands without modifying CLI
4. ✓ Commands are registered in one place
5. ✓ Tests pass and each command can be tested independently

## 🧪 Test Your Understanding

**Question 1:** What's the difference between Command and Strategy patterns?
- **Strategy**: Different ways to do the same thing
- **Command**: Encapsulate requests as objects

**Question 2:** When should you use Command Pattern?
- [ ] When you have a giant switch statement
- [ ] When you need undo/redo functionality
- [ ] When you want to queue operations
- [ ] All of the above

**Question 3:** How would you add a "search-books" command now?
1. Create `SearchBooksCommand` class
2. Register it in `registerCommands()`
3. No changes to switch statement (it's gone!)

## 🎓 Key Takeaways

### When to Use Command Pattern:
- Giant switch/if-else for operations
- Need undo/redo functionality
- Need to queue/schedule operations
- Need to log operations
- Need macro commands (composite)

### When NOT to Use:
- Simple operations that don't need encapsulation
- No need for undo/queuing/logging
- Would add unnecessary complexity

### Real-World Examples:
- GUI buttons (each button is a command)
- Transaction systems (commands can be rolled back)
- Job queues (commands executed asynchronously)
- Macro recording (sequence of commands)
- Remote procedure calls

## 🔄 Advanced: Macro Commands

Create composite commands:

```typescript
export class MacroCommand implements Command {
  constructor(private commands: Command[]) {}

  async execute(): Promise<void> {
    for (const command of this.commands) {
      await command.execute();
    }
  }
}

// Usage:
const setupLibrary = new MacroCommand([
  new AddBookCommand(...),
  new AddBookCommand(...),
  new RegisterMemberCommand(...)
]);
```

## 💭 Reflection Questions

1. How does this improve extensibility?
2. What new features are now possible (undo, history, queuing)?
3. How did this improve testability?
4. What are the trade-offs? (More classes vs flexibility)

## 🎯 Bonus Challenge

Implement:
1. **Undo/Redo** - Make commands undoable
2. **Command History** - Log all executed commands
3. **Batch Commands** - Execute multiple commands at once
4. **Scheduled Commands** - Execute commands at specific times

---

**Next:** `06-observer-pattern.md`
