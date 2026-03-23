import { Member } from '../core/types';

export interface BorrowStrategy {
  calculateFine(daysLate: number): number;
  getMaxBooks(): number;
  canBorrow(member: Member): boolean;
  getBorrowPeriodDays(): number;
  getErrorMessage(member: Member): string;

}

export class StudentBorrowStrategy implements BorrowStrategy {
  protected finePerDay: number;
  protected maxBooks: number;
  protected borrowPeriodDays: number;

  constructor() {
    this.finePerDay = 2;
    this.maxBooks = 3;
    this.borrowPeriodDays = 14;

  }
  calculateFine(daysLate: number): number {
    return daysLate * this.finePerDay;  
  }
  getMaxBooks(): number {
    return this.maxBooks;
  }
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < this.maxBooks && member.fines === 0;
  }
  getBorrowPeriodDays(): number {
    return this.borrowPeriodDays;
  }
  getErrorMessage(member: Member): string {
    if (member.borrowedBooks.length >= this.maxBooks) {
      return `Students can only borrow ${this.maxBooks} books`;
    }
    if (member.fines > 0) {
      return 'Clear your fines before borrowing';
    }
    return 'Cannot borrow';
  }
}

export class FacultyBorrowStrategy implements BorrowStrategy {
  protected finePerDay: number;
  protected maxBooks: number;
  protected borrowPeriodDays: number;

  constructor() {
    this.finePerDay = 1;
    this.maxBooks = 10;
    this.borrowPeriodDays = 60;

  }
  calculateFine(daysLate: number): number {
    return daysLate * this.finePerDay;  
  }
  getMaxBooks(): number {
    return this.maxBooks;
  }
  getBorrowPeriodDays(): number {
    return this.borrowPeriodDays;
  }
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < this.maxBooks;
  }
  getErrorMessage(member: Member): string {
    if (member.borrowedBooks.length >= this.maxBooks) {
      return `Faculty can only borrow ${this.maxBooks} books`;
    }
    return 'Cannot borrow';
  }
}

export class GuestBorrowStrategy implements BorrowStrategy {
  protected finePerDay: number;
  protected maxBooks: number;
  protected borrowPeriodDays: number;

  constructor() {
    this.finePerDay = 5;
    this.maxBooks = 1;
    this.borrowPeriodDays = 7;

  }
  calculateFine(daysLate: number): number {
    return daysLate * this.finePerDay;  
  }
  getMaxBooks(): number {
    return this.maxBooks;
  }
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < this.maxBooks && member.fines === 0;
  }
  getBorrowPeriodDays(): number {
    return this.borrowPeriodDays;
  }
  getErrorMessage(member: Member): string {
    if (member.borrowedBooks.length >= this.maxBooks) {
      return `Guests can only borrow ${this.maxBooks} book`;
    }
    if (member.fines > 0) {
      return 'Clear your fines before borrowing';
    }
    return 'Cannot borrow';
  }
}

export class BorrowStrategyFactory {
  static create(memberType: string): BorrowStrategy {
    switch(memberType) {
      case 'student':
        return new StudentBorrowStrategy();
      case 'faculty':
        return new FacultyBorrowStrategy();
      case 'guest':
        return new GuestBorrowStrategy();
      default:
        throw new Error(`Unknown member type: ${memberType}`);
    }
  }
}
