// Adapter Pattern: Adapt file storage to repository interface

import { Book, Member, Transaction } from '../../core/types';
import * as fs from 'fs';
import * as path from 'path';

export interface DataRepository {
  saveBooks(books: Book[]): void;
  loadBooks(): Book[];
  saveMembers(members: Member[]): void;
  loadMembers(): Member[];
  saveTransactions(transactions: Transaction[]): void;
  loadTransactions(): Transaction[];
}

export class FileStorageAdapter implements DataRepository {
  constructor(private dataPath: string) {
    if (!fs.existsSync(dataPath)) {
      fs.mkdirSync(dataPath, { recursive: true });
    }
  }

  saveBooks(books: Book[]): void {
    this.writeJson('books.json', books);
  }

  loadBooks(): Book[] {
    return this.readJson('books.json', []);
  }

  saveMembers(members: Member[]): void {
    this.writeJson('members.json', members);
  }

  loadMembers(): Member[] {
    return this.readJson('members.json', []);
  }

  saveTransactions(transactions: Transaction[]): void {
    this.writeJson('transactions.json', transactions);
  }

  loadTransactions(): Transaction[] {
    return this.readJson('transactions.json', []);
  }

  private writeJson(filename: string, data: any): void {
    const filePath = path.join(this.dataPath, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  private readJson<T>(filename: string, defaultValue: T): T {
    const filePath = path.join(this.dataPath, filename);
    if (!fs.existsSync(filePath)) {
      return defaultValue;
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
}
