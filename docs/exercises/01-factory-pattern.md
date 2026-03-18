# Exercise 1: Factory Pattern

## 🎯 Learning Objective

Learn to centralize object creation logic and eliminate scattered instantiation code.

## 🚨 The Problem

Look at `src/bad-design/LibraryManager.ts`:

```typescript
// ID generation scattered in multiple methods
const id = 'BOOK-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

// Later in another method:
const id = 'MEM-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
```

**Issues:**
1. **Duplicate code** - ID generation logic repeated
2. **Inconsistent format** - Easy to make mistakes
3. **Hard to change** - Need to update multiple places
4. **No encapsulation** - Creation logic exposed everywhere
5. **Violates DRY** - Don't Repeat Yourself

## 🔍 Why This Is Bad

### Maintenance Nightmare
If you need to change ID format (e.g., use UUID), you must find and update every occurrence.

### Testing Difficulty
Can't mock or control ID generation for tests.

### Inconsistency Risk
Different developers might create IDs differently.

### Violates Single Responsibility
Methods that add books/members shouldn't know HOW to generate IDs.

## 💡 The Solution: Factory Pattern

**Factory Pattern** centralizes object creation logic in a dedicated factory class.

### Benefits:
- Single place to change creation logic
- Consistent object creation
- Easy to test and mock
- Follows Single Responsibility Principle

## 📝 Your Task

### Step 1: Create ID Factory

Create `src/factories/IdFactory.ts`:

```typescript
export class IdFactory {
  // TODO: Implement methods:
  // - generateBookId(): string
  // - generateMemberId(): string
  // - generateTransactionId(): string
}
```

**Hints:**
- Consider using a more robust ID generation (UUID?)
- Should each method have a different prefix?
- How can you make this testable?

### Step 2: Create Entity Factories

Create `src/factories/BookFactory.ts`:

```typescript
export class BookFactory {
  // TODO: Create books with proper validation
  // - Should validate inputs
  // - Should use IdFactory for IDs
  // - Should set default status
}
```

Create `src/factories/MemberFactory.ts`:

```typescript
export class MemberFactory {
  // TODO: Create members with proper validation
}
```

### Step 3: Refactor LibraryManager

Replace inline object creation with factory calls:

```typescript
// Before:
const id = 'BOOK-' + Date.now() + '...';
const book: Book = { id, title, author, isbn, status: 'available' };

// After:
const book = this.bookFactory.create(title, author, isbn);
```

### Step 4: Add Validation Factory (Bonus)

Create `src/factories/ValidatorFactory.ts`:

```typescript
// Factory that creates validators for different entity types
export class ValidatorFactory {
  // TODO: Return appropriate validator for entity type
}
```

## ✅ Verification

Your refactoring is successful when:

1. ✓ No ID generation logic in LibraryManager
2. ✓ All object creation goes through factories
3. ✓ Validation is centralized
4. ✓ Tests pass (run `npm test`)
5. ✓ Easy to change ID format in one place

## 🧪 Test Your Understanding

**Question 1:** When should you use Factory Pattern?
- [ ] Always, for every object creation
- [ ] When object creation is complex or varies
- [ ] Only for database entities
- [ ] Never, it's over-engineering

**Question 2:** What's the difference between Factory and Builder?
- Think about this before checking the answer below

**Question 3:** Could you use a Factory to create different types of Members (Student, Faculty, Guest) as separate classes?

## 🎓 Key Takeaways

### When to Use Factory Pattern:
- Object creation is complex
- Creation logic is duplicated
- You need to centralize creation
- Creation varies based on conditions

### When NOT to Use:
- Simple object creation (just `new MyClass()`)
- No variation in creation logic
- Would add unnecessary complexity

### Real-World Examples:
- `React.createElement()` - Factory for React elements
- `document.createElement()` - Factory for DOM elements
- Database connection factories
- Logger factories

## 📚 Further Reading

After completing this exercise:
1. Compare your solution with `src/patterns/factory/` (only after attempting!)
2. Read about Abstract Factory Pattern (more advanced)
3. Move to Exercise 2: Builder Pattern

## 💭 Reflection Questions

1. How did this refactoring improve the code?
2. What would happen if you needed to add a new entity type?
3. How does this make testing easier?
4. What are the trade-offs of using factories?

---

**Next:** `02-builder-pattern.md`
