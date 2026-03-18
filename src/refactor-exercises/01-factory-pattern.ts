// TODO: Exercise 1 - Factory Pattern
// 
// Current Problem:
// - ID generation logic is duplicated across LibraryManager
// - Object creation is scattered and inconsistent
//
// Your Task:
// 1. Create IdFactory to centralize ID generation
// 2. Create BookFactory to create Book objects
// 3. Create MemberFactory to create Member objects
// 4. Refactor LibraryManager to use these factories
//
// Hints:
// - Consider using UUID for more robust IDs
// - Factories should handle validation
// - Think about how to make factories testable
//
// Reference: docs/exercises/01-factory-pattern.md

export class IdFactory {
  // TODO: Implement ID generation methods
}

export class BookFactory {
  // TODO: Implement book creation with validation
}

export class MemberFactory {
  // TODO: Implement member creation with validation
}
