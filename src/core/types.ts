export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  status: 'available' | 'borrowed' | 'reserved';
  borrowedBy?: string;
  dueDate?: Date;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  type: 'student' | 'faculty' | 'guest';
  borrowedBooks: string[];
  fines: number;
}

export interface Transaction {
  id: string;
  bookId: string;
  memberId: string;
  type: 'borrow' | 'return';
  date: Date;
  dueDate?: Date;
  fine?: number;
}

export enum MemberType {
  Student = 'student',
  Faculty = 'faculty',
  Guest = 'guest'
}