# Exercise 4: Strategy Pattern

## 🎯 Learning Objective

Learn to eliminate massive conditional logic by encapsulating algorithms in separate strategy classes.

## 🚨 The Problem

Look at `src/bad-design/LibraryManager.ts` in the `borrowBook` method:

```typescript
if (member.type === 'student') {
  if (member.borrowedBooks.length >= 3) {
    throw new Error('Students can only borrow 3 books');
  }
  if (member.fines > 0) {
    throw new Error('Clear your fines before borrowing');
  }
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);
  book.dueDate = dueDate;
} else if (member.type === 'faculty') {
  if (member.borrowedBooks.length >= 10) {
    throw new Error('Faculty can only borrow 10 books');
  }
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 60);
  book.dueDate = dueDate;
} else if (member.type === 'guest') {
  // ... more conditions
}
```

**Issues:**
1. **Massive nested conditionals** - Hard to read and understand
2. **Duplicate logic** - Similar checks repeated for each type
3. **Violates Open/Closed Principle** - Adding new member type requires modifying this method
4. **Hard to test** - Must test all branches
5. **Scattered business rules** - Borrow rules mixed with fine calculation

## 🔍 Why This Is Bad

### Maintenance Nightmare
Adding a new member type (e.g., "researcher") requires:
- Modifying borrowBook method
- Modifying returnBook method
- Modifying fine calculation
- Risk of forgetting one place

### Testing Complexity
Must test every combination of member type and condition.

### Violates SOLID Principles
- **Single Responsibility**: Method does too much
- **Open/Closed**: Not open for extension, requires modification

### Poor Readability
Nested conditionals are cognitive overhead.

## 💡 The Solution: Strategy Pattern

**Strategy Pattern** encapsulates algorithms (strategies) in separate classes, making them interchangeable.

### Structure:
```
BorrowStrategy (interface)
├── StudentBorrowStrategy
├── FacultyBorrowStrategy
└── GuestBorrowStrategy
```

### Benefits:
- Each strategy is a separate class
- Easy to add new strategies
- Easy to test each strategy independently
- Business rules are explicit and documented

## 📝 Your Task

### Step 1: Define Strategy Interface

Create `src/strategies/BorrowStrategy.ts`:

```typescript
export interface BorrowStrategy {
  canBorrow(member: Member): boolean;
  getMaxBooks(): number;
  getBorrowPeriodDays(): number;
  calculateFine(daysLate: number): number;
  getErrorMessage(member: Member): string;
}
```

### Step 2: Implement Concrete Strategies

Create three strategy classes:
- `StudentBorrowStrategy`
- `FacultyBorrowStrategy`
- `GuestBorrowStrategy`

**Example:**
```typescript
export class StudentBorrowStrategy implements BorrowStrategy {
  canBorrow(member: Member): boolean {
    // TODO: Implement student-specific rules
  }

  getMaxBooks(): number {
    return 3;
  }

  getBorrowPeriodDays(): number {
    return 14;
  }

  calculateFine(daysLate: number): number {
    return daysLate * 2; // $2 per day for students
  }

  getErrorMessage(member: Member): string {
    // TODO: Return appropriate error message
  }
}
```

### Step 3: Create Strategy Factory

Create `src/factories/BorrowStrategyFactory.ts`:

```typescript
export class BorrowStrategyFactory {
  static create(memberType: string): BorrowStrategy {
    // TODO: Return appropriate strategy based on member type
  }
}
```

### Step 4: Refactor LibraryManager

Replace conditional logic with strategy:

```typescript
// Before:
if (member.type === 'student') {
  // ... lots of code
} else if (member.type === 'faculty') {
  // ... lots of code
}

// After:
const strategy = BorrowStrategyFactory.create(member.type);
if (!strategy.canBorrow(member)) {
  throw new Error(strategy.getErrorMessage(member));
}
const dueDate = new Date();
dueDate.setDate(dueDate.getDate() + strategy.getBorrowPeriodDays());
```

### Step 5: Apply to Fine Calculation

Refactor the `returnBook` method to use the same strategy for fine calculation.

## ✅ Verification

Your refactoring is successful when:

1. ✓ No if/else chains for member types in LibraryManager
2. ✓ Each member type has its own strategy class
3. ✓ Easy to add new member types without modifying existing code
4. ✓ Business rules are explicit in strategy classes
5. ✓ Tests pass and are easier to write

## 🧪 Test Your Understanding

**Question 1:** What's the key difference between Strategy and State patterns?

**Question 2:** When should you use Strategy Pattern?
- [ ] When you have multiple if/else statements
- [ ] When you need different algorithms for the same task
- [ ] When behavior varies by type
- [ ] All of the above

**Question 3:** How would you add a "researcher" member type now?
- Create `ResearcherBorrowStrategy` class
- Update factory to return it
- No changes to LibraryManager needed!

## 🎓 Key Takeaways

### When to Use Strategy Pattern:
- Multiple algorithms for the same task
- Conditional logic based on type/state
- Need to switch algorithms at runtime
- Want to isolate algorithm implementation

### When NOT to Use:
- Only one algorithm
- Simple conditional logic
- Algorithms don't vary independently

### Real-World Examples:
- Payment methods (Credit Card, PayPal, Crypto)
- Sorting algorithms (QuickSort, MergeSort)
- Compression algorithms (ZIP, GZIP, BZIP2)
- Authentication strategies (OAuth, JWT, Basic)

## 🔄 Comparison with Other Patterns

### Strategy vs State:
- **Strategy**: Client chooses algorithm
- **State**: Object changes behavior based on internal state

### Strategy vs Command:
- **Strategy**: Different ways to do the same thing
- **Command**: Encapsulate requests as objects

## 💭 Reflection Questions

1. How many places did you have to change to add a new member type?
2. How did this improve testability?
3. What are the trade-offs? (More classes vs simpler logic)
4. Could you use Strategy for other parts of the system?

## 🎯 Bonus Challenge

Apply Strategy Pattern to:
1. **Search strategies** - Search books by title, author, ISBN
2. **Notification strategies** - Email, SMS, Push notifications
3. **Report generation** - PDF, CSV, JSON formats

---

**Next:** `05-command-pattern.md`
