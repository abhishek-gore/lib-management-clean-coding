# Exercise 6: Observer Pattern

## 🎯 Learning Objective

Learn to implement publish-subscribe mechanism for reacting to events without tight coupling.

## 🚨 The Problem

Currently, when a book is borrowed or returned:
- No logging of events
- No notifications to users
- No analytics tracking
- No audit trail

Adding these features would require modifying `LibraryManager` directly, violating Open/Closed Principle.

## 💡 The Solution: Observer Pattern

**Observer Pattern** defines a one-to-many dependency where observers are notified when subject changes.

### Structure:
```
LibraryEventPublisher (Subject)
├── LoggingObserver
├── NotificationObserver
├── AnalyticsObserver
└── AuditObserver
```

## 📝 Your Task

### Step 1: Define Event Types

```typescript
export interface LibraryEvent {
  type: 'book_borrowed' | 'book_returned' | 'book_added' | 'member_registered';
  data: any;
  timestamp: Date;
}
```

### Step 2: Create Observer Interface

```typescript
export interface LibraryObserver {
  update(event: LibraryEvent): void;
}
```

### Step 3: Implement Event Publisher

```typescript
export class LibraryEventPublisher {
  private observers: LibraryObserver[] = [];

  subscribe(observer: LibraryObserver): void {
    // TODO
  }

  unsubscribe(observer: LibraryObserver): void {
    // TODO
  }

  notify(event: LibraryEvent): void {
    // TODO: Notify all observers
  }
}
```

### Step 4: Create Concrete Observers

```typescript
export class LoggingObserver implements LibraryObserver {
  update(event: LibraryEvent): void {
    console.log(`[LOG] ${event.type}:`, event.data);
  }
}

export class NotificationObserver implements LibraryObserver {
  update(event: LibraryEvent): void {
    if (event.type === 'book_borrowed') {
      // Send notification
    }
  }
}
```

### Step 5: Integrate with LibraryManager

```typescript
// In LibraryManager
private eventPublisher = new LibraryEventPublisher();

public borrowBook(bookId: string, memberId: string): void {
  // ... existing logic
  
  this.eventPublisher.notify({
    type: 'book_borrowed',
    data: { bookId, memberId, dueDate },
    timestamp: new Date()
  });
}
```

## ✅ Verification

1. ✓ Events are published when actions occur
2. ✓ Multiple observers can subscribe
3. ✓ Adding new observers doesn't modify LibraryManager
4. ✓ Observers are decoupled from each other

## 🎓 Key Takeaways

### When to Use Observer Pattern:
- Need to notify multiple objects of state changes
- Want loose coupling between subject and observers
- Need to add/remove observers dynamically

### Real-World Examples:
- Event listeners in DOM
- Redux store subscriptions
- Pub/Sub messaging systems
- Model-View updates in MVC

---

**Next:** `07-adapter-pattern.md`
