// TODO: Exercise 1 - Factory Pattern

import { v4 as uuid } from "uuid";
import { validateAddBookInput } from "../validations/book";
import { Book, Member, MemberType } from "../core/types";
import { validateMemberInput } from "../validations/member";
export class IdFactory {
  static generateBookId(): string {
    return "BOOK-" + uuid();
  }

  static generateMemberId(): string {
    return "MEM-" + uuid();
  }

  static generateTransactionId(): string {
    return "TRAN-" + uuid();
  }
}

export class BookFactory {
  static create(title: string, author: string, isbn: string): Book {
    validateAddBookInput({ title, author, isbn });
    return {
      id: IdFactory.generateBookId(),
      title,
      author,
      isbn,
      status: "available",
    };
  }
}

export class MemberFactory {
  static createMember(name: string, email: string, type: MemberType): Member {
    validateMemberInput({ name, email, type });
    return {
      id: IdFactory.generateMemberId(),
      name,
      email,
      type,
      borrowedBooks: [],
      fines: 0,
    };
  }
}
