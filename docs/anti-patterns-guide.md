# Anti-Patterns Reference Guide

## What You'll Find in `src/bad-design/`

### 1. God Class
**Location:** `LibraryManager.ts`

**Problem:** One class does everything
- Business logic
- Validation
- Persistence
- ID generation
- Error handling

**Why it's bad:**
- Hard to test
- Hard to maintain
- Violates Single Responsibility Principle
- Changes ripple everywhere

### 2. Massive Conditional Logic
**Location:** `LibraryManager.ts` - `borrowBook()` and `returnBook()`

**Problem:** Nested if/else for member types

**Why it's bad:**
- Hard to read
- Duplicate logic
- Violates Open/Closed Principle
- Adding new types requires modifying existing code

**Solution:** Strategy Pattern

### 3. Giant Switch Statement
**Location:** `CLI.ts` - `run()`

**Problem:** Switch statement for all commands

**Why it's bad:**
- Grows with every command
- Violates Open/Closed Principle
- No command history/undo
- Hard to test

**Solution:** Command Pattern

### 4. Tight Coupling
**Problem:** Direct dependencies everywhere

**Why it's bad:**
- Hard to test (can't mock)
- Hard to change implementations
- No flexibility

**Solution:** Dependency Injection, Adapter Pattern

### 5. Duplicate Code
**Problem:** ID generation, validation, fine calculation repeated

**Why it's bad:**
- Maintenance nightmare
- Inconsistency risk
- Violates DRY

**Solution:** Factory Pattern, Strategy Pattern

### 6. Mixed Concerns
**Problem:** File I/O mixed with business logic

**Why it's bad:**
- Can't test business logic without file system
- Can't swap storage implementations
- Violates Separation of Concerns

**Solution:** Adapter Pattern, Repository Pattern

## How to Use This Guide

1. Read the problem description
2. Find the code in `src/bad-design/`
3. Identify the anti-pattern
4. Read the corresponding exercise in `docs/exercises/`
5. Refactor using the appropriate pattern
