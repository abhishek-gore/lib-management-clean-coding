// Observer Pattern: Notify when library events occur

export interface LibraryEvent {
  type: 'book_borrowed' | 'book_returned' | 'book_added' | 'member_registered';
  data: any;
  timestamp: Date;
}

export interface LibraryObserver {
  update(event: LibraryEvent): void;
}

export class LibraryEventPublisher {
  private observers: LibraryObserver[] = [];

  subscribe(observer: LibraryObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: LibraryObserver): void {
    this.observers = this.observers.filter(o => o !== observer);
  }

  notify(event: LibraryEvent): void {
    this.observers.forEach(observer => observer.update(event));
  }
}

// Example observers
export class LoggingObserver implements LibraryObserver {
  update(event: LibraryEvent): void {
    console.log(`[${event.timestamp.toISOString()}] ${event.type}:`, event.data);
  }
}

export class NotificationObserver implements LibraryObserver {
  update(event: LibraryEvent): void {
    if (event.type === 'book_borrowed') {
      console.log(`📧 Notification: Book borrowed - Due date: ${event.data.dueDate}`);
    }
  }
}
