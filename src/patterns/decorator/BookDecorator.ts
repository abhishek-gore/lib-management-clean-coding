// Decorator Pattern: Add behavior to objects dynamically

import { Book } from "../../core/types";


export interface BookComponent {
  getDetails(): string;
  getPrice(): number;
}

export class BasicBook implements BookComponent {
  constructor(private book: Book, private basePrice: number) {}

  getDetails(): string {
    return `${this.book.title} by ${this.book.author}`;
  }

  getPrice(): number {
    return this.basePrice;
  }
}

export abstract class BookDecorator implements BookComponent {
  constructor(protected book: BookComponent) {}

  getDetails(): string {
    return this.book.getDetails();
  }

  getPrice(): number {
    return this.book.getPrice();
  }
}

export class GiftWrapDecorator extends BookDecorator {
  getDetails(): string {
    return `${super.getDetails()} [Gift Wrapped]`;
  }

  getPrice(): number {
    return super.getPrice() + 5;
  }
}

export class ExpressDeliveryDecorator extends BookDecorator {
  getDetails(): string {
    return `${super.getDetails()} [Express Delivery]`;
  }

  getPrice(): number {
    return super.getPrice() + 10;
  }
}

export class InsuranceDecorator extends BookDecorator {
  getDetails(): string {
    return `${super.getDetails()} [Insured]`;
  }

  getPrice(): number {
    return super.getPrice() + 3;
  }
}

// Usage:
// let book = new BasicBook(bookData, 20);
// book = new GiftWrapDecorator(book);
// book = new ExpressDeliveryDecorator(book);
// console.log(book.getDetails()); // "Title by Author [Gift Wrapped] [Express Delivery]"
// console.log(book.getPrice());   // 35
