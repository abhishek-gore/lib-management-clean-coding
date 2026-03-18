// TODO: Exercise 5 - Command Pattern
//
// Current Problem:
// - Giant switch statement in CLI.ts
// - Adding new commands requires modifying the switch
// - No command history or undo capability
//
// Your Task:
// 1. Create Command interface
// 2. Implement concrete commands (AddBookCommand, BorrowBookCommand, etc.)
// 3. Create CommandInvoker to manage commands
// 4. Refactor CLI to use command pattern
//
// Hints:
// - Each command should encapsulate one operation
// - Commands should be self-contained
// - Think about how to pass dependencies to commands
//
// Reference: docs/exercises/05-command-pattern.md

export interface Command {
  execute(): Promise<void>;
}

export interface UndoableCommand extends Command {
  undo(): Promise<void>;
}

export class CommandInvoker {
  // TODO: Implement command registration and execution
}

export class AddBookCommand implements Command {
  execute(): Promise<void> {
      throw new Error('Not implemented');
  }
  // TODO: Implement add book command
}

export class BorrowBookCommand implements Command {
  execute(): Promise<void> {
      throw new Error('Not implemented');
  }
  // TODO: Implement borrow book command
}

export class ReturnBookCommand implements Command {
  execute(): Promise<void> {
      throw new Error('Not implemented');
  }
}

// TODO: Implement remaining commands:
// - ListBooksCommand
// - RegisterMemberCommand
// - ListMembersCommand
// - HelpCommand
