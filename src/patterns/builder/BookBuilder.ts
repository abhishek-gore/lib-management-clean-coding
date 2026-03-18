// Builder Pattern: Construct complex Book objects

import { Book } from '../../core/types';

export class BookBuilder {
  private book: Partial<Book> = {
    status: 'available'
  };

  setId(id: string): BookBuilder {
    this.book.id = id;
    return this;
  }

  setTitle(title: string): BookBuilder {
    this.book.title = title;
    return this;
  }

  setAuthor(author: string): BookBuilder {
    this.book.author = author;
    return this;
  }

  setIsbn(isbn: string): BookBuilder {
    this.book.isbn = isbn;
    return this;
  }

  setStatus(status: 'available' | 'borrowed' | 'reserved'): BookBuilder {
    this.book.status = status;
    return this;
  }

  build(): Book {
    if (!this.book.id || !this.book.title || !this.book.author || !this.book.isbn) {
      throw new Error('Missing required book fields');
    }
    return this.book as Book;
  }

  reset(): void {
    this.book = { status: 'available' };
  }
}
