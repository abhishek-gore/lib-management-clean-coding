// TODO: Exercise 4 - Strategy Pattern
//
// Current Problem:
// - Massive if/else chains for different member types
// - Borrow rules and fine calculation are hardcoded
// - Adding new member types requires modifying multiple methods
//
// Your Task:
// 1. Create BorrowStrategy interface
// 2. Implement StudentBorrowStrategy, FacultyBorrowStrategy, GuestBorrowStrategy
// 3. Create BorrowStrategyFactory
// 4. Refactor LibraryManager to use strategies
//
// Hints:
// - Each strategy should encapsulate ALL rules for that member type
// - Think about what methods the strategy interface needs
// - Consider how to handle error messages
//
// Reference: docs/exercises/04-strategy-pattern.md

import { Member } from '../core/types';

export interface BorrowStrategy {
  // TODO: Define strategy interface
  // Consider: canBorrow, getMaxBooks, getBorrowPeriodDays, calculateFine
}

export class StudentBorrowStrategy implements BorrowStrategy {
  // TODO: Implement student-specific rules
  // - Max 3 books
  // - 14 day borrow period
  // - $2/day fine
  // - Cannot borrow with outstanding fines
}

export class FacultyBorrowStrategy implements BorrowStrategy {
  // TODO: Implement faculty-specific rules
  // - Max 10 books
  // - 60 day borrow period
  // - $1/day fine
}

export class GuestBorrowStrategy implements BorrowStrategy {
  // TODO: Implement guest-specific rules
  // - Max 1 book
  // - 7 day borrow period
  // - $5/day fine
  // - Cannot borrow with outstanding fines
}

export class BorrowStrategyFactory {
  // TODO: Create factory to return appropriate strategy
}
