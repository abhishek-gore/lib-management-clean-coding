import { Book, Member, MemberType, Transaction } from "../core/types";
import * as fs from "fs";
import * as path from "path";
import {
  BookFactory,
  IdFactory,
  MemberFactory,
} from "../refactor-exercises/01-factory-pattern";
import { BorrowStrategyFactory } from "../refactor-exercises/04-strategy-pattern";

// 🚨 ANTI-PATTERN: God Class
// This class does EVERYTHING - violates Single Responsibility Principle
// TODO: Refactor using Factory, Strategy, Command, Observer patterns

export class LibraryManager {
  private static instance: LibraryManager; // Global state abuse
  private books: Book[] = [];
  private members: Member[] = [];
  private transactions: Transaction[] = [];
  private dataPath = path.join(process.cwd(), "data");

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

  public addBook(title: string, author: string, isbn: string): void {
    for (let i = 0; i < this.books.length; i++) {
      if (this.books[i].isbn === isbn) {
        throw new Error("Book with this ISBN already exists");
      }
    }

    const book = BookFactory.create(title, author, isbn);

    this.books.push(book);
    this.saveData();
    console.log(`✓ Book added: ${title}`);
  }

  public borrowBook(bookId: string, memberId: string): void {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      throw new Error("Book not found");
    }

    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      throw new Error("Member not found");
    }

    if (book.status !== "available") {
      throw new Error("Book is not available");
    }

    const strategy = BorrowStrategyFactory.create(member.type);

    if (!strategy.canBorrow(member)) {
      throw new Error(strategy.getErrorMessage(member));
    }
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + strategy.getBorrowPeriodDays());
    book.dueDate = dueDate;
    book.status = "borrowed";
    book.borrowedBy = memberId;
    member.borrowedBooks.push(bookId);

    // Transaction recording (should be separate concern)
    const transaction: Transaction = {
      id: IdFactory.generateTransactionId(),
      bookId,
      memberId,
      type: "borrow",
      date: new Date(),
      dueDate: book.dueDate,
    };
    this.transactions.push(transaction);

    this.saveData();
    console.log(`✓ Book borrowed: ${book.title}`);
  }

  public returnBook(bookId: string, memberId: string): void {
    const book = this.books.find((b) => b.id === bookId);
    if (!book) {
      throw new Error("Book not found");
    }

    const member = this.members.find((m) => m.id === memberId);
    if (!member) {
      throw new Error("Member not found");
    }

    if (book.borrowedBy !== memberId) {
      throw new Error("This book was not borrowed by this member");
    }

    let fine = 0;
    if (book.dueDate) {
      const today = new Date();
      const dueDate = new Date(book.dueDate);
      if (today > dueDate) {
        const daysLate = Math.floor(
          (today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        const strategy = BorrowStrategyFactory.create(member.type);
        if (daysLate) {
          fine = strategy.calculateFine(daysLate);
        }

        member.fines += fine;
      }
    }

    book.status = "available";
    book.borrowedBy = undefined;
    book.dueDate = undefined;
    member.borrowedBooks = member.borrowedBooks.filter((id) => id !== bookId);

    const transaction: Transaction = {
      id: IdFactory.generateTransactionId(),
      bookId,
      memberId,
      type: "return",
      date: new Date(),
      fine,
    };
    this.transactions.push(transaction);

    this.saveData();

    if (fine > 0) {
      console.log(`✓ Book returned with fine: $${fine}`);
    } else {
      console.log(`✓ Book returned: ${book.title}`);
    }
  }

  public registerMember(name: string, email: string, type: MemberType): void {
    for (let i = 0; i < this.members.length; i++) {
      if (this.members[i].email === email) {
        throw new Error("Member with this email already exists");
      }
    }
    const member = MemberFactory.createMember(name, email, type);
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

      const booksPath = path.join(this.dataPath, "books.json");
      const membersPath = path.join(this.dataPath, "members.json");
      const transactionsPath = path.join(this.dataPath, "transactions.json");

      if (fs.existsSync(booksPath)) {
        this.books = JSON.parse(fs.readFileSync(booksPath, "utf-8"));
      }
      if (fs.existsSync(membersPath)) {
        this.members = JSON.parse(fs.readFileSync(membersPath, "utf-8"));
      }
      if (fs.existsSync(transactionsPath)) {
        this.transactions = JSON.parse(
          fs.readFileSync(transactionsPath, "utf-8")
        );
      }
    } catch (error) {
      console.error("Error loading data:", error);
    }
  }

  private saveData(): void {
    try {
      if (!fs.existsSync(this.dataPath)) {
        fs.mkdirSync(this.dataPath, { recursive: true });
      }

      fs.writeFileSync(
        path.join(this.dataPath, "books.json"),
        JSON.stringify(this.books, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, "members.json"),
        JSON.stringify(this.members, null, 2)
      );
      fs.writeFileSync(
        path.join(this.dataPath, "transactions.json"),
        JSON.stringify(this.transactions, null, 2)
      );
    } catch (error) {
      console.error("Error saving data:", error);
    }
  }
}
