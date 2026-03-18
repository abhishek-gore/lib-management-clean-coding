// Chain of Responsibility: Validation pipeline

export interface ValidationHandler {
  setNext(handler: ValidationHandler): ValidationHandler;
  handle(data: any): void;
}

export abstract class BaseValidationHandler implements ValidationHandler {
  private nextHandler?: ValidationHandler;

  setNext(handler: ValidationHandler): ValidationHandler {
    this.nextHandler = handler;
    return handler;
  }

  handle(data: any): void {
    this.validate(data);
    if (this.nextHandler) {
      this.nextHandler.handle(data);
    }
  }

  protected abstract validate(data: any): void;
}

export class RequiredFieldValidator extends BaseValidationHandler {
  constructor(private fields: string[]) {
    super();
  }

  protected validate(data: any): void {
    for (const field of this.fields) {
      if (!data[field] || data[field].trim() === '') {
        throw new Error(`${field} is required`);
      }
    }
  }
}

export class EmailValidator extends BaseValidationHandler {
  protected validate(data: any): void {
    if (data.email && !data.email.includes('@')) {
      throw new Error('Invalid email format');
    }
  }
}

export class ISBNValidator extends BaseValidationHandler {
  protected validate(data: any): void {
    if (data.isbn) {
      const isbn = data.isbn.replace(/[-\s]/g, '');
      if (isbn.length !== 10 && isbn.length !== 13) {
        throw new Error('ISBN must be 10 or 13 digits');
      }
    }
  }
}

// Usage example:
// const validator = new RequiredFieldValidator(['title', 'author'])
//   .setNext(new ISBNValidator());
// validator.handle(bookData);
