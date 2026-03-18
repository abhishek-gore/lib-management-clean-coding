# Library Management System - Design Patterns Learning Repository

## 🎯 Purpose

This repository is a **hands-on learning playground** for mastering design patterns through refactoring.

**Key Philosophy**: Learn by fixing broken code, not by reading perfect examples.

## 🚨 Important

This codebase is **intentionally flawed**. It contains anti-patterns, code smells, and architectural problems that you will refactor using proper design patterns.

## 🏗️ Project Overview

A CLI-based Library Management System with intentionally poor architecture that needs refactoring.

### Commands

```bash
npm run library add-book
npm run library borrow
npm run library return
npm run library list-books
npm run library register-member
```

## 📁 Repository Structure

```
src/
├── bad-design/          # Flawed implementations (your starting point)
├── patterns/            # Correct pattern implementations (reference)
├── refactor-exercises/  # TODO tasks for learning
├── cli/                 # Command implementations
├── core/                # Domain models
└── docs/                # Exercise explanations
```

## 🎓 Learning Path

### Phase 1: Understand the Problems
1. Read `docs/00-overview.md`
2. Explore `src/bad-design/` - identify code smells
3. Run the CLI and observe the mess

### Phase 2: Refactor by Pattern Category
1. **Creational Patterns** - Fix object creation chaos
2. **Structural Patterns** - Improve component composition
3. **Behavioral Patterns** - Clean up algorithmic complexity

### Phase 3: Verify Your Refactoring
1. Run tests (they should pass after refactoring)
2. Compare with `src/patterns/` (only after attempting)

## 🔨 Design Patterns Covered

### Creational
- Factory Pattern
- Builder Pattern
- Singleton Pattern

### Structural
- Adapter Pattern
- Facade Pattern
- Decorator Pattern

### Behavioral
- Strategy Pattern
- Command Pattern
- Observer Pattern
- State Pattern
- Chain of Responsibility Pattern

## 🐛 Anti-Patterns Included

- God Classes
- Massive Conditional Logic
- Tight Coupling
- Duplicate Code
- SOLID Violations
- Hardcoded Dependencies
- Global State Abuse

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run CLI
npm run library -- --help

# Run tests (will fail initially)
npm test
```

## 📚 Documentation

Each exercise has detailed documentation in `docs/`:
- What's wrong with the current implementation
- Why it's problematic
- Which pattern solves it
- Hints (no full solutions)

## 🎯 Learning Objectives

By completing this repository, you will:
- Recognize design patterns in real scenarios
- Understand when and why to apply each pattern
- Master SOLID principles
- Develop architectural thinking
- Build muscle memory for refactoring

## 💡 Tips

- Don't peek at `src/patterns/` until you've attempted the refactoring
- Read the docs for each exercise before starting
- Tests are your guide - make them pass
- Commit after each successful refactor

## 📖 Recommended Order

1. Start with `docs/00-overview.md`
2. Follow exercises in `docs/exercises/` numbered order
3. Refactor one pattern at a time
4. Verify with tests before moving on

---

**Remember**: The goal is not to write perfect code immediately, but to develop the instinct to recognize and fix architectural problems.
