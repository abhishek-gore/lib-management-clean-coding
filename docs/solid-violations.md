# SOLID Principles Violations

## Single Responsibility Principle (SRP)

### Violation: LibraryManager
**Problem:** Does too many things
- Manages books
- Manages members
- Handles transactions
- Validates input
- Persists data
- Generates IDs

**Fix:** Split into separate classes
- `BookRepository`
- `MemberRepository`
- `TransactionService`
- `ValidationService`
- `IdGenerator`

## Open/Closed Principle (OCP)

### Violation: Member Type Conditionals
**Problem:** Adding new member types requires modifying existing code

**Fix:** Strategy Pattern - extend by adding new strategy class

### Violation: CLI Switch Statement
**Problem:** Adding new commands requires modifying switch

**Fix:** Command Pattern - extend by registering new command

## Liskov Substitution Principle (LSP)

### Violation: Not applicable in current bad design
**Note:** This principle is about inheritance hierarchies

## Interface Segregation Principle (ISP)

### Violation: LibraryManager interface too large
**Problem:** Clients depend on methods they don't use

**Fix:** Split into smaller interfaces
- `IBookManager`
- `IMemberManager`
- `ITransactionManager`

## Dependency Inversion Principle (DIP)

### Violation: Direct file system dependency
**Problem:** LibraryManager directly uses `fs` module

**Fix:** Depend on abstraction (`DataRepository` interface)
- High-level modules shouldn't depend on low-level modules
- Both should depend on abstractions
