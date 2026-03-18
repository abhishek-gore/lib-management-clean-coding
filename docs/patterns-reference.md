# Design Patterns Quick Reference

## Creational Patterns

### Factory Pattern
**Purpose:** Centralize object creation logic

**When to use:**
- Object creation is complex
- Creation logic is duplicated
- Need to create different types based on conditions

**Example:** `IdFactory`, `BookFactory`, `MemberFactory`

### Builder Pattern
**Purpose:** Construct complex objects step by step

**When to use:**
- Objects have many optional parameters
- Construction process is complex
- Want to create different representations

**Example:** `BookBuilder` for creating books with validation

### Singleton Pattern
**Purpose:** Ensure only one instance exists

**When to use:**
- Need exactly one instance (logging, config)
- Global access point needed

**When NOT to use:**
- Makes testing difficult
- Creates hidden dependencies
- Consider dependency injection instead

---

## Structural Patterns

### Adapter Pattern
**Purpose:** Make incompatible interfaces work together

**When to use:**
- Need to use existing class with incompatible interface
- Want to create reusable class that cooperates with unrelated classes

**Example:** `FileStorageAdapter` adapts file system to `DataRepository` interface

### Facade Pattern
**Purpose:** Provide simplified interface to complex subsystem

**When to use:**
- Subsystem is complex
- Want to layer your subsystem
- Need to decouple subsystem from clients

**Example:** `LibraryFacade` simplifies borrow/return operations

### Decorator Pattern
**Purpose:** Add behavior to objects dynamically

**When to use:**
- Need to add responsibilities to objects without subclassing
- Want to add/remove responsibilities at runtime

**Example:** `GiftWrapDecorator`, `ExpressDeliveryDecorator`

---

## Behavioral Patterns

### Strategy Pattern
**Purpose:** Encapsulate algorithms and make them interchangeable

**When to use:**
- Multiple algorithms for same task
- Massive if/else or switch statements
- Need to switch algorithms at runtime

**Example:** `StudentBorrowStrategy`, `FacultyBorrowStrategy`

### Command Pattern
**Purpose:** Encapsulate requests as objects

**When to use:**
- Giant switch statements for operations
- Need undo/redo functionality
- Need to queue/schedule operations

**Example:** `AddBookCommand`, `BorrowBookCommand`

### Observer Pattern
**Purpose:** Define one-to-many dependency for notifications

**When to use:**
- Need to notify multiple objects of state changes
- Want loose coupling between subject and observers

**Example:** `LoggingObserver`, `NotificationObserver`

### State Pattern
**Purpose:** Allow object to change behavior when state changes

**When to use:**
- Object behavior depends on state
- Have large conditionals based on state

**Example:** `AvailableState`, `BorrowedState`, `ReservedState`

### Chain of Responsibility
**Purpose:** Pass request along chain of handlers

**When to use:**
- Multiple objects can handle request
- Want to decouple sender from receiver
- Set of handlers should be specified dynamically

**Example:** `RequiredFieldValidator`, `EmailValidator`, `ISBNValidator`

---

## Pattern Relationships

### Factory + Strategy
Use factory to create appropriate strategy based on type

### Command + Observer
Commands can notify observers when executed

### Decorator + Strategy
Decorate objects with different strategies

### Facade + Adapter
Facade can use adapters internally

---

## Anti-Patterns to Avoid

### God Class
**Problem:** One class does everything
**Solution:** Split into smaller, focused classes (SRP)

### Massive Conditionals
**Problem:** Giant if/else or switch statements
**Solution:** Strategy or State pattern

### Tight Coupling
**Problem:** Direct dependencies everywhere
**Solution:** Dependency injection, interfaces

### Duplicate Code
**Problem:** Same logic repeated
**Solution:** Factory, Strategy, or extract to shared function

---

## SOLID Principles

**S** - Single Responsibility Principle
- Each class should have one reason to change

**O** - Open/Closed Principle
- Open for extension, closed for modification

**L** - Liskov Substitution Principle
- Subtypes must be substitutable for base types

**I** - Interface Segregation Principle
- Many specific interfaces better than one general

**D** - Dependency Inversion Principle
- Depend on abstractions, not concretions

---

## When NOT to Use Patterns

- Don't use patterns for the sake of using patterns
- Start simple, refactor when complexity emerges
- Patterns add indirection - use when benefits outweigh costs
- YAGNI (You Aren't Gonna Need It)

---

## Pattern Selection Guide

**Problem:** Duplicate object creation logic
→ **Factory Pattern**

**Problem:** Complex object construction
→ **Builder Pattern**

**Problem:** Massive if/else for types
→ **Strategy Pattern**

**Problem:** Giant switch for commands
→ **Command Pattern**

**Problem:** Need to notify multiple objects
→ **Observer Pattern**

**Problem:** Incompatible interfaces
→ **Adapter Pattern**

**Problem:** Complex subsystem
→ **Facade Pattern**

**Problem:** Add behavior dynamically
→ **Decorator Pattern**

**Problem:** Behavior depends on state
→ **State Pattern**

**Problem:** Chain of handlers
→ **Chain of Responsibility**
