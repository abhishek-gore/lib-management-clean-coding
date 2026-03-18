# Learning Checklist

## Phase 1: Understanding the Problems ⏱️ 1-2 hours

- [ ] Read `README.md`
- [ ] Read `docs/00-overview.md`
- [ ] Read `QUICKSTART.md`
- [ ] Explore `src/bad-design/LibraryManager.ts`
- [ ] Explore `src/cli/CLI.ts`
- [ ] Run the CLI commands and observe behavior
- [ ] List all anti-patterns you can identify
- [ ] Read `docs/anti-patterns-guide.md`
- [ ] Read `docs/solid-violations.md`

## Phase 2: Creational Patterns ⏱️ 3-4 hours

### Exercise 1: Factory Pattern
- [ ] Read `docs/exercises/01-factory-pattern.md`
- [ ] Identify duplicate object creation in bad design
- [ ] Create `IdFactory`
- [ ] Create `BookFactory`
- [ ] Create `MemberFactory`
- [ ] Refactor `LibraryManager` to use factories
- [ ] Run tests
- [ ] Compare with `src/patterns/factory/` (after attempting)
- [ ] Reflect: When would you use Factory pattern?

### Exercise 2: Builder Pattern
- [ ] Read exercise documentation
- [ ] Create `BookBuilder`
- [ ] Implement step-by-step construction
- [ ] Add validation in builder
- [ ] Refactor book creation to use builder
- [ ] Run tests
- [ ] Compare with reference
- [ ] Reflect: Factory vs Builder - when to use each?

### Exercise 3: Singleton Removal
- [ ] Identify singleton abuse in `LibraryManager`
- [ ] Understand why it's problematic
- [ ] Refactor to use dependency injection
- [ ] Make LibraryManager testable
- [ ] Run tests
- [ ] Reflect: When is Singleton appropriate?

## Phase 3: Behavioral Patterns ⏱️ 4-6 hours

### Exercise 4: Strategy Pattern
- [ ] Read `docs/exercises/04-strategy-pattern.md`
- [ ] Identify massive conditionals in `borrowBook()`
- [ ] Create `BorrowStrategy` interface
- [ ] Implement `StudentBorrowStrategy`
- [ ] Implement `FacultyBorrowStrategy`
- [ ] Implement `GuestBorrowStrategy`
- [ ] Create `BorrowStrategyFactory`
- [ ] Refactor `LibraryManager` to use strategies
- [ ] Apply to fine calculation in `returnBook()`
- [ ] Run tests
- [ ] Compare with `src/patterns/strategy/`
- [ ] Reflect: How easy is it to add new member types now?

### Exercise 5: Command Pattern
- [ ] Read `docs/exercises/05-command-pattern.md`
- [ ] Identify giant switch in `CLI.ts`
- [ ] Create `Command` interface
- [ ] Create `CommandInvoker`
- [ ] Implement `AddBookCommand`
- [ ] Implement `BorrowBookCommand`
- [ ] Implement `ReturnBookCommand`
- [ ] Implement remaining commands
- [ ] Refactor CLI to use command pattern
- [ ] Run tests
- [ ] Compare with `src/patterns/command/`
- [ ] Reflect: What new features are now possible?

### Exercise 6: Observer Pattern
- [ ] Read `docs/exercises/06-observer-pattern.md`
- [ ] Create `LibraryEvent` interface
- [ ] Create `LibraryObserver` interface
- [ ] Implement `LibraryEventPublisher`
- [ ] Create `LoggingObserver`
- [ ] Create `NotificationObserver`
- [ ] Integrate with `LibraryManager`
- [ ] Run tests
- [ ] Compare with `src/patterns/observer/`
- [ ] Reflect: How does this improve extensibility?

## Phase 4: Structural Patterns ⏱️ 3-4 hours

### Exercise 7: Adapter Pattern
- [ ] Read exercise documentation
- [ ] Identify file I/O coupling in `LibraryManager`
- [ ] Create `DataRepository` interface
- [ ] Implement `FileStorageAdapter`
- [ ] Refactor `LibraryManager` to use adapter
- [ ] Run tests
- [ ] Compare with `src/patterns/adapter/`
- [ ] Reflect: How easy is it to swap storage now?

### Exercise 8: Facade Pattern
- [ ] Read exercise documentation
- [ ] Identify complex subsystem interactions
- [ ] Create `LibraryFacade`
- [ ] Simplify borrow/return operations
- [ ] Integrate with CLI
- [ ] Run tests
- [ ] Compare with `src/patterns/facade/`
- [ ] Reflect: How does this simplify client code?

### Exercise 9: Decorator Pattern
- [ ] Read exercise documentation
- [ ] Create `BookComponent` interface
- [ ] Implement `BasicBook`
- [ ] Create `BookDecorator` base class
- [ ] Implement concrete decorators
- [ ] Test decorator combinations
- [ ] Compare with `src/patterns/decorator/`
- [ ] Reflect: When would you use Decorator vs inheritance?

## Phase 5: Advanced Patterns ⏱️ 2-3 hours

### Exercise 10: State Pattern
- [ ] Read exercise documentation
- [ ] Create `BookState` interface
- [ ] Implement `AvailableState`
- [ ] Implement `BorrowedState`
- [ ] Implement `ReservedState`
- [ ] Refactor book status transitions
- [ ] Run tests
- [ ] Compare with `src/patterns/state/`
- [ ] Reflect: State vs Strategy - what's the difference?

### Exercise 11: Chain of Responsibility
- [ ] Read exercise documentation
- [ ] Create `ValidationHandler` interface
- [ ] Implement `RequiredFieldValidator`
- [ ] Implement `EmailValidator`
- [ ] Implement `ISBNValidator`
- [ ] Create validation chains
- [ ] Refactor validation logic
- [ ] Run tests
- [ ] Compare with `src/patterns/chain-of-responsibility/`
- [ ] Reflect: How does this improve validation?

## Phase 6: Integration & Mastery ⏱️ 2-4 hours

- [ ] Refactor entire codebase from scratch
- [ ] All tests pass
- [ ] No anti-patterns remain
- [ ] SOLID principles followed
- [ ] Code is clean and maintainable
- [ ] Add new feature using patterns
- [ ] Write new tests
- [ ] Document your design decisions

## Final Assessment

### Can you answer these questions?

- [ ] When should you use Factory vs Builder?
- [ ] When should you use Strategy vs State?
- [ ] When should you use Command vs Strategy?
- [ ] When is Singleton appropriate?
- [ ] What's the difference between Adapter and Facade?
- [ ] When should you use Decorator vs inheritance?
- [ ] How do patterns relate to SOLID principles?
- [ ] When should you NOT use a pattern?

### Can you do these tasks?

- [ ] Identify anti-patterns in unfamiliar code
- [ ] Choose appropriate pattern for a problem
- [ ] Implement pattern without looking at reference
- [ ] Explain trade-offs of using a pattern
- [ ] Refactor code to use patterns
- [ ] Combine multiple patterns effectively

## Bonus Challenges

- [ ] Add authentication system using patterns
- [ ] Add search functionality using Strategy
- [ ] Add report generation using Template Method
- [ ] Add caching using Decorator
- [ ] Add transaction rollback using Memento
- [ ] Add plugin system using patterns
- [ ] Write blog post explaining what you learned
- [ ] Teach someone else (best way to learn!)

---

## Time Investment

**Minimum:** 15-20 hours
**Recommended:** 25-30 hours
**Mastery:** 40+ hours with practice projects

## Success Criteria

You've mastered this repository when you:
1. Can recognize patterns in real code
2. Know when and why to apply each pattern
3. Can implement patterns from memory
4. Understand trade-offs and alternatives
5. Can explain patterns to others
6. Apply patterns to your own projects

---

**Remember:** The goal is not to memorize patterns, but to develop architectural thinking and problem-solving skills.
