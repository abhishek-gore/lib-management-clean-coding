export const validateAddBookInput = (book: any): void => {
    const { title, author, isbn } = book;
    if (!title || title.trim() === '') {
        throw new Error('Title is required');
      }
      if (!author || author.trim() === '') {
        throw new Error('Author is required');
      }
      if (!isbn || isbn.trim() === '') {
        throw new Error('ISBN is required');
      }
  
}