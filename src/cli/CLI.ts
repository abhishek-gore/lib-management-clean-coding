import { LibraryManager } from '../bad-design/LibraryManager';
import * as readline from 'readline';

// 🚨 ANTI-PATTERN: Giant switch statement (should use Command Pattern)
// 🚨 ANTI-PATTERN: Tight coupling to LibraryManager
// 🚨 ANTI-PATTERN: No separation of concerns

export class CLI {
  private manager = LibraryManager.getInstance();
  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  public async run(): Promise<void> {
    const args = process.argv.slice(2);
    const command = args[0];

    // 🚨 ANTI-PATTERN: Massive switch statement
    // Every new command requires modifying this switch
    // Violates Open/Closed Principle
    switch (command) {
      case 'add-book':
        await this.handleAddBook();
        break;
      
      case 'borrow':
        await this.handleBorrow();
        break;
      
      case 'return':
        await this.handleReturn();
        break;
      
      case 'list-books':
        this.handleListBooks();
        break;
      
      case 'register-member':
        await this.handleRegisterMember();
        break;
      
      case 'list-members':
        this.handleListMembers();
        break;
      
      case '--help':
      case 'help':
      case undefined:
        this.showHelp();
        break;
      
      default:
        console.error(`Unknown command: ${command}`);
        this.showHelp();
        process.exit(1);
    }

    this.rl.close();
  }

  // 🚨 ANTI-PATTERN: Duplicate input handling logic across methods
  private async handleAddBook(): Promise<void> {
    console.log('\n📚 Add New Book\n');
    
    const title = await this.question('Book title: ');
    const author = await this.question('Author: ');
    const isbn = await this.question('ISBN: ');

    try {
      this.manager.addBook(title, author, isbn);
    } catch (error) {
      console.error(`❌ Error: ${(error as Error).message}`);
      process.exit(1);
    }
  }

  private async handleBorrow(): Promise<void> {
    console.log('\n📖 Borrow Book\n');
    
    // Show available books
    const books = this.manager.listBooks().filter(b => b.status === 'available');
    if (books.length === 0) {
      console.log('No books available');
      return;
    }

    console.log('Available books:');
    books.forEach((book, idx) => {
      console.log(`${idx + 1}. ${book.title} by ${book.author} (${book.id})`);
    });

    const bookId = await this.question('\nBook ID: ');
    const memberId = await this.question('Member ID: ');

    try {
      this.manager.borrowBook(bookId, memberId);
    } catch (error) {
      console.error(`❌ Error: ${(error as Error).message}`);
      process.exit(1);
    }
  }

  private async handleReturn(): Promise<void> {
    console.log('\n📥 Return Book\n');
    
    const bookId = await this.question('Book ID: ');
    const memberId = await this.question('Member ID: ');

    try {
      this.manager.returnBook(bookId, memberId);
    } catch (error) {
      console.error(`❌ Error: ${(error as Error).message}`);
      process.exit(1);
    }
  }

  private handleListBooks(): void {
    const books = this.manager.listBooks();
    
    if (books.length === 0) {
      console.log('No books in library');
      return;
    }

    console.log('\n📚 Library Books\n');
    books.forEach(book => {
      const status = book.status === 'available' ? '✓ Available' : `✗ ${book.status}`;
      console.log(`${book.id}: ${book.title} by ${book.author} - ${status}`);
      if (book.borrowedBy) {
        console.log(`   Borrowed by: ${book.borrowedBy}`);
        console.log(`   Due: ${book.dueDate}`);
      }
    });
  }

  private async handleRegisterMember(): Promise<void> {
    console.log('\n👤 Register New Member\n');
    
    const name = await this.question('Name: ');
    const email = await this.question('Email: ');
    const typeInput = await this.question('Type (student/faculty/guest): ');
    
    const type = typeInput.toLowerCase() as 'student' | 'faculty' | 'guest';
    if (!['student', 'faculty', 'guest'].includes(type)) {
      console.error('❌ Invalid member type');
      process.exit(1);
    }

    try {
      this.manager.registerMember(name, email, type);
    } catch (error) {
      console.error(`❌ Error: ${(error as Error).message}`);
      process.exit(1);
    }
  }

  private handleListMembers(): void {
    const members = this.manager.listMembers();
    
    if (members.length === 0) {
      console.log('No members registered');
      return;
    }

    console.log('\n👥 Library Members\n');
    members.forEach(member => {
      console.log(`${member.id}: ${member.name} (${member.type})`);
      console.log(`   Email: ${member.email}`);
      console.log(`   Books borrowed: ${member.borrowedBooks.length}`);
      console.log(`   Fines: $${member.fines}`);
    });
  }

  private showHelp(): void {
    console.log(`
Library Management System

Usage:
  npm run library <command>

Commands:
  add-book          Add a new book to the library
  borrow            Borrow a book
  return            Return a borrowed book
  list-books        List all books
  register-member   Register a new member
  list-members      List all members
  help              Show this help message
    `);
  }

  private question(prompt: string): Promise<string> {
    return new Promise(resolve => {
      this.rl.question(prompt, resolve);
    });
  }
}
