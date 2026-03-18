// Facade Pattern: Simplify complex library operations

import { Book, Member } from '../../core/types';
import { BorrowStrategyFactory } from '../strategy/BorrowStrategy';
import { LibraryEventPublisher, LibraryEvent } from '../observer/LibraryObserver';

export class LibraryFacade {
  constructor(
    private books: Book[],
    private members: Member[],
    private eventPublisher: LibraryEventPublisher
  ) {}

  borrowBook(bookId: string, memberId: string): void {
    const book = this.findBook(bookId);
    const member = this.findMember(memberId);
    
    this.validateBookAvailable(book);
    
    const strategy = BorrowStrategyFactory.create(member.type);
    
    if (!strategy.canBorrow(member)) {
      throw new Error(strategy.getErrorMessage(member));
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + strategy.getBorrowPeriodDays());

    book.status = 'borrowed';
    book.borrowedBy = memberId;
    book.dueDate = dueDate;
    member.borrowedBooks.push(bookId);

    this.eventPublisher.notify({
      type: 'book_borrowed',
      data: { bookId, memberId, dueDate },
      timestamp: new Date()
    });
  }

  returnBook(bookId: string, memberId: string): void {
    const book = this.findBook(bookId);
    const member = this.findMember(memberId);
    
    if (book.borrowedBy !== memberId) {
      throw new Error('Book not borrowed by this member');
    }

    const fine = this.calculateFine(book, member);
    
    book.status = 'available';
    book.borrowedBy = undefined;
    book.dueDate = undefined;
    member.borrowedBooks = member.borrowedBooks.filter(id => id !== bookId);
    member.fines += fine;

    this.eventPublisher.notify({
      type: 'book_returned',
      data: { bookId, memberId, fine },
      timestamp: new Date()
    });
  }

  private findBook(bookId: string): Book {
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error('Book not found');
    return book;
  }

  private findMember(memberId: string): Member {
    const member = this.members.find(m => m.id === memberId);
    if (!member) throw new Error('Member not found');
    return member;
  }

  private validateBookAvailable(book: Book): void {
    if (book.status !== 'available') {
      throw new Error('Book not available');
    }
  }

  private calculateFine(book: Book, member: Member): number {
    if (!book.dueDate) return 0;
    
    const today = new Date();
    const dueDate = new Date(book.dueDate);
    
    if (today <= dueDate) return 0;
    
    const daysLate = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
    const strategy = BorrowStrategyFactory.create(member.type);
    
    return strategy.calculateFine(daysLate);
  }
}
