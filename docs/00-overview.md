# Design Patterns Learning Repository - Overview

## 🎯 Learning Philosophy

This repository teaches design patterns through **active refactoring**, not passive reading.

You will:
1. Analyze intentionally flawed code
2. Identify anti-patterns and code smells
3. Refactor using appropriate design patterns
4. Verify your solution with tests

## 🚨 The Current State

The codebase in `src/bad-design/` is a mess. It contains:

### God Class (`LibraryManager.ts`)
- Does everything: validation, business logic, persistence, ID generation
- Violates Single Responsibility Principle
- Hard to test, hard to extend, hard to maintain

### Massive Conditional Logic
- Nested if/else statements for member types
- Duplicate logic across methods
- Should use **Strategy Pattern**

### Giant Switch Statement (`CLI.ts`)
- Every command is a case in a switch
- Adding new commands requires modifying the switch
- Violates Open/Closed Principle
- Should use **Command Pattern**

### Tight Coupling
- CLI directly depends on LibraryManager
- Business logic mixed with I/O operations
- No dependency injection

### Global State Abuse
- Singleton pattern misused
- Makes testing impossible
- Creates hidden dependencies

### No Separation of Concerns
- Validation mixed with business logic
- File I/O mixed with domain logic
- No clear boundaries

## 📚 Patterns You'll Apply

### Creational Patterns

**Factory Pattern**
- Problem: Object creation scattered everywhere
- Solution: Centralize creation logic
- Use case: Creating different member types, ID generation

**Builder Pattern**
- Problem: Complex object construction
- Solution: Step-by-step object building
- Use case: Building Book objects with validation

**Singleton Pattern (Proper Use)**
- Problem: Current singleton is misused
- Solution: Use dependency injection instead
- Learn when NOT to use Singleton

### Structural Patterns

**Adapter Pattern**
- Problem: File I/O tightly coupled to business logic
- Solution: Adapt file system to repository interface
- Use case: `FileStorageAdapter` implements `DataRepository`

**Facade Pattern**
- Problem: Complex subsystem interactions
- Solution: Provide simplified interface
- Use case: `LibraryFacade` simplifies borrow/return operations

**Decorator Pattern**
- Problem: Adding behavior requires modifying classes
- Solution: Wrap objects to add behavior
- Use case: Adding logging, validation, caching

### Behavioral Patterns

**Strategy Pattern**
- Problem: Massive if/else for member types
- Solution: Encapsulate algorithms in separate classes
- Use case: Borrow rules, fine calculation

**Command Pattern**
- Problem: Giant switch statement for CLI commands
- Solution: Encapsulate commands as objects
- Use case: CLI command handling

**Observer Pattern**
- Problem: No way to react to library events
- Solution: Publish/subscribe mechanism
- Use case: Logging, notifications, analytics

**State Pattern**
- Problem: Book status transitions are implicit
- Solution: Explicit state objects
- Use case: Book states (Available, Borrowed, Reserved)

**Chain of Responsibility**
- Problem: Validation logic scattered
- Solution: Chain of validation handlers
- Use case: Input validation pipeline

## 🎓 Learning Path

### Phase 1: Understand the Mess (1-2 hours)
1. Read this overview
2. Explore `src/bad-design/LibraryManager.ts`
3. Identify all the problems (make a list)
4. Run the CLI and see it work (despite being terrible)

### Phase 2: Refactor by Category (8-12 hours)

**Week 1: Creational Patterns**
- Exercise 1: Extract ID generation (Factory)
- Exercise 2: Build books properly (Builder)
- Exercise 3: Remove singleton abuse (DI)

**Week 2: Behavioral Patterns**
- Exercise 4: Extract borrow rules (Strategy)
- Exercise 5: Refactor CLI commands (Command)
- Exercise 6: Add event system (Observer)

**Week 3: Structural Patterns**
- Exercise 7: Separate persistence (Adapter)
- Exercise 8: Simplify operations (Facade)
- Exercise 9: Add cross-cutting concerns (Decorator)

### Phase 3: Advanced Patterns (4-6 hours)
- Exercise 10: Book state machine (State)
- Exercise 11: Validation pipeline (Chain of Responsibility)

## 🔍 How to Approach Each Exercise

1. **Read the exercise documentation** in `docs/exercises/`
2. **Identify the problem** in `src/bad-design/`
3. **Plan your refactoring** (don't code yet!)
4. **Implement the pattern** in your working directory
5. **Run tests** to verify correctness
6. **Compare with reference** in `src/patterns/` (only after attempting)
7. **Reflect**: What did you learn? When would you use this pattern?

## 💡 Key Insights You'll Gain

### When to Use Each Pattern

**Factory**: When object creation is complex or varies by type
**Builder**: When objects have many optional parameters
**Strategy**: When you have multiple algorithms for the same task
**Command**: When you need to parameterize, queue, or log operations
**Observer**: When changes in one object should trigger updates in others
**Adapter**: When you need to make incompatible interfaces work together
**Facade**: When you want to simplify a complex subsystem

### When NOT to Use Patterns

- Don't use patterns for the sake of using patterns
- Start simple, refactor when complexity emerges
- Patterns add indirection - use when benefits outweigh costs

## 🎯 Success Criteria

You've mastered this repository when you can:

1. **Recognize** anti-patterns in real codebases
2. **Explain** why the original code was problematic
3. **Choose** the appropriate pattern for each problem
4. **Implement** patterns without looking at references
5. **Justify** your design decisions
6. **Know** when NOT to use a pattern

## 📖 Next Steps

Start with `docs/exercises/01-factory-pattern.md`

Remember: The goal is not perfect code, but **architectural thinking**.
