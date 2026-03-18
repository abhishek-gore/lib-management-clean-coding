# Quick Start Guide

## Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Try the Bad Design

```bash
# Register a member
npm run library register-member

# Add a book
npm run library add-book

# List books
npm run library list-books

# Borrow a book
npm run library borrow

# Return a book
npm run library return
```

## Explore the Code

### 1. Start with the Bad Design
```bash
# Open and read these files:
src/bad-design/LibraryManager.ts  # The God Class
src/cli/CLI.ts                     # Giant switch statement
```

### 2. Identify Problems
Make a list of all the anti-patterns you find:
- [ ] God Class
- [ ] Massive conditionals
- [ ] Giant switch statement
- [ ] Duplicate code
- [ ] Tight coupling
- [ ] Mixed concerns

### 3. Read Documentation
```bash
docs/00-overview.md              # Start here
docs/anti-patterns-guide.md      # Reference guide
docs/solid-violations.md         # SOLID principles
docs/exercises/                  # Step-by-step exercises
```

### 4. Start Refactoring

**Recommended Order:**
1. Factory Pattern (Exercise 1)
2. Builder Pattern (Exercise 2)
3. Singleton Removal (Exercise 3)
4. Strategy Pattern (Exercise 4)
5. Command Pattern (Exercise 5)
6. Observer Pattern (Exercise 6)
7. Adapter Pattern (Exercise 7)
8. Facade Pattern (Exercise 8)

### 5. Verify Your Work

```bash
# Run tests
npm test

# Compare with reference implementation
# (Only after attempting!)
src/patterns/
```

## Learning Tips

1. **Don't rush** - Understand the problem before coding
2. **Make it work first** - Then make it clean
3. **Test frequently** - Run tests after each change
4. **Commit often** - Track your progress
5. **Reflect** - Ask yourself: "Why is this better?"

## Common Mistakes

❌ **Looking at solutions too early**
✅ Struggle with the problem first

❌ **Trying to refactor everything at once**
✅ One pattern at a time

❌ **Memorizing patterns**
✅ Understanding when and why to use them

❌ **Over-engineering**
✅ Apply patterns only when they solve real problems

## Getting Help

- Read the exercise documentation thoroughly
- Look at the hints in the exercise files
- Check the anti-patterns guide
- Review SOLID principles violations
- Only then peek at reference implementations

## Next Steps

After completing all exercises:
1. Refactor the entire codebase from scratch
2. Add new features using the patterns
3. Apply these patterns to your own projects
4. Teach someone else (best way to learn!)

---

**Ready?** Start with `docs/00-overview.md`
