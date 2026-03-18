import { Book, Member, Transaction } from '../core/types';
import * as fs from 'fs';
import * as path from 'path';

// 🚨 ANTI-PATTERN: God Class
// This class does EVERYTHING - violates Single Responsibility Principle
// TODO: Refactor using Factory, Strategy, Command, Observer patterns

export class LibraryManager {
  private static instance: LibraryManager; // Global state abuse
  private books: Book[] = [];
  private members: Member[] = [];
  private transactions: Transaction[] = [];
  private dataPath = path.join(process.cwd(), 'data');

  // 🚨 ANTI-PATTERN: Singleton misuse (not thread-safe, hard to test)
  public static getInstance(): LibraryManager {
    if (!LibraryManager.instance) {
      LibraryManager.instance = new LibraryManager();
    }
    return LibraryManager.instance;
  }

  private constructor() {
    this.loadData();
  }

  // 🚨 ANTI-PATTERN: Massive method with multiple responsibilities
  public addBook(title: string, author: string, isbn: string): void {
    // Validation logic mixed with business logic
    if (!title || title.trim() === '') {
      throw new Error('Title is required');
    }
    if (!author || author.trim() === '') {
      throw new Error('Author is required');
    }
    if (!isbn || isbn.trim() === '') {
      throw new Error('ISBN is required');
    }

    // Duplicate ISBN check
    for (let i = 0; i < this.books.length; i++) {
      if (this.books[i].isbn === isbn) {
        throw new Error('Book with this ISBN already exists');
      }
    }

    // ID generation logic (should be separate)
    const id = 'BOOK-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

    const book: Book = {
      id,
      title,
      author,
      isbn,
      status: 'available'
    };

    this.books.push(book);
    this.saveData();
    console.log(`✓ Book added: ${title}`);
  }

  // 🚨 ANTI-PATTERN: Massive conditional logic (should use Strategy Pattern)
  public borrowBook(bookId: string, memberId: string): void {
    const book = this.books.find(b => b.id === bookId);
    if (!book) {
      throw new Error('Book not found');
    }

    const member = this.members.find(m => m.id === memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    if (book.status !== 'available') {
      throw new Error('Book is not available');
    }

    // 🚨 ANTI-PATTERN: Hardcoded business rules with nested conditionals
    // Different rules for different member types (should use Strategy Pattern)
    if (member.type === 'student') {
      if (member.borrowedBooks.length >= 3) {
        throw new Error('Students can only borrow 3 books');
      }
      if (member.fines > 0) {
        throw new Error('Clear your fines before borrowing');
      }
      // Student borrow period: 14 days
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
      book.dueDate = dueDate;
    } else if (member.type === 'faculty') {
      if (member.borrowedBooks.length >= 10) {
        throw new Error('Faculty can only borrow 10 books');
      }
      // Faculty borrow period: 60 days
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 60);
      book.dueDate = dueDate;
    } else if (member.type === 'guest') {
      if (member.borrowedBooks.length >= 1) {
        throw new Error('Guests can only borrow 1 book');
      }
      if (member.fines > 0) {
        throw new Error('Clear your fines before borrowing');
      }
      // Guest borrow period: 7 days
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 7);
      book.dueDate = dueDate;
    }

    book.status = 'borrowed';
    book.borrowedBy = memberId;
    member.borrowedBooks.push(bookId);

    // Transaction recording (should be separate concern)
    const transaction: Transaction = {
      id: 'TXN-' + Date.now(),
      bookId,
      memberId,
      type: 'borrow',
      date: new Date(),
      dueDate: book.dueDate
    };
    this.transactions.push(transaction);

    this.saveData();
    console.log(`✓ Book borrowed: ${book.title}`);
  }

  // 🚨 ANTI-PATTERN: Duplicate logic with borrowBook (fine calculation)
  public returnBook(bookId: string, memberId: string): void {
    const book = this.books.find(b => b.id === bookId);
    if (!book) {
      throw new Error('Book not found');
    }

    const member = this.members.find(m => m.id === memberId);
    if (!member) {
      throw new Error('Member not found');
    }

    if (book.borrowedBy !== memberId) {
      throw new Error('This book was not borrowed by this member');
    }

    // 🚨 ANTI-PATTERN: Complex fine calculation logic (should be Strategy)
    let fine = 0;
    if (book.dueDate) {
      const today = new Date();
      const dueDate = new Date(book.dueDate);
      if (today > dueDate) {
        const daysLate = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
        
        // Different fine rates for different member types
        if (member.type === 'student') {
          fine = daysLate * 2; // $2 per day
        } else if (member.type === 'faculty') {
          fine = daysLate * 1; // $1 per day
        } else if (member.type === 'guest') {
          fine = daysLate * 5; // $5 per day
        }
        
        member.fines += fine;
      }
    }

    book.status = 'available';
    book.borrowedBy = undefined;
    book.dueDate = undefined;
    member.borrowedBooks = member.borrowedBooks.filter(id => id !== bookId);

    const transaction: Transaction = {
      id: 'TXN-' + Date.now(),
      bookId,
      memberId,
      type: 'return',
      date: new Date(),
      fine
    };
    this.transactions.push(transaction);

    this.saveData();
    
    if (fine > 0) {
      console.log(`✓ Book returned with fine: $${fine}`);
    } else {
      console.log(`✓ Book returned: ${book.title}`);
    }
  }

  // 🚨 ANTI-PATTERN: Another massive method with validation mixed in
  public registerMember(name: string, email: string, type: 'student' | 'faculty' | 'guest'): void {
    if (!name || name.trim() === '') {
      throw new Error('Name is required');
    }
    if (!email || email.trim() === '') {
      throw new Error('Email is required');
    }
    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    // Duplicate email check
    for (let i = 0; i < this.members.length; i++) {
      if (this.members[i].email === email) {
        throw new Error('Member with this email already exists');
      }
    }

    const id = 'MEM-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

    const member: Member = {
      id,
      name,
      email,
      type,
      borrowedBooks: [],
      fines: 0
    };

    this.members.push(member);
    this.saveData();
    console.log(`✓ Member registered: ${name} (${type})`);
  }

  public listBooks(): Book[] {
    return this.books;
  }

  public listMembers(): Member[] {
    return this.members;
  }

  // 🚨 ANTI-PATTERN: File I/O mixed with business logic (should use Adapter/Facade)
  private loadData(): void {
    try {
      if (!fs.existsSync(this.dataPath)) {
        fs.mkdirSync(this.dataPath, { recursive: true });
      }

      const booksPath = path.join(this.dataPath, 'books.json');
      const membersPath = path.join(this.dataPath, 'members.json');
      const transactionsPath = path.join(this.dataPath, 'transactions.json');

      if (fs.existsSync(booksPath)) {
        this.books = JSON.parse(fs.readFileSync(booksPath, 'utf-8'));
      }
      if (fs.existsSync(membersPath)) {
        this.members = JSON.parse(fs.readFileSync(membersPath, 'utf-8'));
      }
      if (fs.existsSync(transactionsPath)) {
        this.transactions = JSON.parse(fs.readFileSync(transactionsPath, 'utf-8'));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  private saveData(): void {
    try {
      if (!fs.existsSync(this.dataPath)) {
        fs.mkdirSync(this.dataPath, { recursive: true });
      }

      fs.writeFileSync(
        path.join(this.dataPath, 'books.json'),
        JSON.stringify(this.books, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'members.json'),
        JSON.stringify(this.members, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, 'transactions.json'),
        JSON.stringify(this.transactions, null, 2)
      );
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }
}
