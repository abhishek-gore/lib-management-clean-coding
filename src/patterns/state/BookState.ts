// State Pattern: Manage book states explicitly

import { Book } from '../../core/types';

export interface BookState {
  borrow(book: Book, memberId: string): void;
  return(book: Book): void;
  reserve(book: Book, memberId: string): void;
  getStatus(): string;
}

export class AvailableState implements BookState {
  borrow(book: Book, memberId: string): void {
    book.status = 'borrowed';
    book.borrowedBy = memberId;
  }

  return(book: Book): void {
    throw new Error('Book is not borrowed');
  }

  reserve(book: Book, memberId: string): void {
    book.status = 'reserved';
    book.borrowedBy = memberId;
  }

  getStatus(): string {
    return 'available';
  }
}

export class BorrowedState implements BookState {
  borrow(book: Book, memberId: string): void {
    throw new Error('Book is already borrowed');
  }

  return(book: Book): void {
    book.status = 'available';
    book.borrowedBy = undefined;
    book.dueDate = undefined;
  }

  reserve(book: Book, memberId: string): void {
    throw new Error('Cannot reserve borrowed book');
  }

  getStatus(): string {
    return 'borrowed';
  }
}

export class ReservedState implements BookState {
  borrow(book: Book, memberId: string): void {
    if (book.borrowedBy !== memberId) {
      throw new Error('Book is reserved by another member');
    }
    book.status = 'borrowed';
  }

  return(book: Book): void {
    throw new Error('Book is not borrowed');
  }

  reserve(book: Book, memberId: string): void {
    throw new Error('Book is already reserved');
  }

  getStatus(): string {
    return 'reserved';
  }
}
