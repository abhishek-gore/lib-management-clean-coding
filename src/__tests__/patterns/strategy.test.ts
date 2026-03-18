import { BorrowStrategyFactory } from '../../patterns/strategy/BorrowStrategy';
import { Member } from '../../core/types';

describe('Strategy Pattern - Borrow Rules', () => {
  describe('StudentBorrowStrategy', () => {
    const strategy = BorrowStrategyFactory.create('student');

    it('should allow students to borrow up to 3 books', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'John',
        email: 'john@test.com',
        type: 'student',
        borrowedBooks: ['BOOK-1', 'BOOK-2'],
        fines: 0
      };

      expect(strategy.canBorrow(member)).toBe(true);
    });

    it('should not allow students to borrow more than 3 books', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'John',
        email: 'john@test.com',
        type: 'student',
        borrowedBooks: ['BOOK-1', 'BOOK-2', 'BOOK-3'],
        fines: 0
      };

      expect(strategy.canBorrow(member)).toBe(false);
    });

    it('should not allow students with fines to borrow', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'John',
        email: 'john@test.com',
        type: 'student',
        borrowedBooks: [],
        fines: 10
      };

      expect(strategy.canBorrow(member)).toBe(false);
    });

    it('should have 14 day borrow period', () => {
      expect(strategy.getBorrowPeriodDays()).toBe(14);
    });

    it('should calculate fine at $2 per day', () => {
      expect(strategy.calculateFine(5)).toBe(10);
    });
  });

  describe('FacultyBorrowStrategy', () => {
    const strategy = BorrowStrategyFactory.create('faculty');

    it('should allow faculty to borrow up to 10 books', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'Prof. Smith',
        email: 'smith@test.com',
        type: 'faculty',
        borrowedBooks: Array(9).fill('BOOK'),
        fines: 0
      };

      expect(strategy.canBorrow(member)).toBe(true);
    });

    it('should have 60 day borrow period', () => {
      expect(strategy.getBorrowPeriodDays()).toBe(60);
    });

    it('should calculate fine at $1 per day', () => {
      expect(strategy.calculateFine(5)).toBe(5);
    });
  });

  describe('GuestBorrowStrategy', () => {
    const strategy = BorrowStrategyFactory.create('guest');

    it('should allow guests to borrow only 1 book', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'Guest',
        email: 'guest@test.com',
        type: 'guest',
        borrowedBooks: [],
        fines: 0
      };

      expect(strategy.canBorrow(member)).toBe(true);
    });

    it('should not allow guests to borrow more than 1 book', () => {
      const member: Member = {
        id: 'MEM-1',
        name: 'Guest',
        email: 'guest@test.com',
        type: 'guest',
        borrowedBooks: ['BOOK-1'],
        fines: 0
      };

      expect(strategy.canBorrow(member)).toBe(false);
    });

    it('should have 7 day borrow period', () => {
      expect(strategy.getBorrowPeriodDays()).toBe(7);
    });

    it('should calculate fine at $5 per day', () => {
      expect(strategy.calculateFine(5)).toBe(25);
    });
  });
});
