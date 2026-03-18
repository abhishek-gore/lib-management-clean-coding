// Strategy Pattern: Encapsulate borrow rules for different member types

import { Member } from '../../core/types';

export interface BorrowStrategy {
  canBorrow(member: Member): boolean;
  getMaxBooks(): number;
  getBorrowPeriodDays(): number;
  calculateFine(daysLate: number): number;
  getErrorMessage(member: Member): string;
}

export class StudentBorrowStrategy implements BorrowStrategy {
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < 3 && member.fines === 0;
  }

  getMaxBooks(): number {
    return 3;
  }

  getBorrowPeriodDays(): number {
    return 14;
  }

  calculateFine(daysLate: number): number {
    return daysLate * 2;
  }

  getErrorMessage(member: Member): string {
    if (member.borrowedBooks.length >= 3) {
      return 'Students can only borrow 3 books';
    }
    if (member.fines > 0) {
      return 'Clear your fines before borrowing';
    }
    return 'Cannot borrow';
  }
}

export class FacultyBorrowStrategy implements BorrowStrategy {
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < 10;
  }

  getMaxBooks(): number {
    return 10;
  }

  getBorrowPeriodDays(): number {
    return 60;
  }

  calculateFine(daysLate: number): number {
    return daysLate * 1;
  }

  getErrorMessage(member: Member): string {
    return 'Faculty can only borrow 10 books';
  }
}

export class GuestBorrowStrategy implements BorrowStrategy {
  canBorrow(member: Member): boolean {
    return member.borrowedBooks.length < 1 && member.fines === 0;
  }

  getMaxBooks(): number {
    return 1;
  }

  getBorrowPeriodDays(): number {
    return 7;
  }

  calculateFine(daysLate: number): number {
    return daysLate * 5;
  }

  getErrorMessage(member: Member): string {
    if (member.borrowedBooks.length >= 1) {
      return 'Guests can only borrow 1 book';
    }
    if (member.fines > 0) {
      return 'Clear your fines before borrowing';
    }
    return 'Cannot borrow';
  }
}

// Factory for creating strategies
export class BorrowStrategyFactory {
  static create(memberType: string): BorrowStrategy {
    switch (memberType) {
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
