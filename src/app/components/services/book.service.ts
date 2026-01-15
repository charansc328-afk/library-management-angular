import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private books: Book[] = [
    {
      id: 1,
      title: 'Angular Basics',
      author: 'Google',
      genre: 'Tech',
      available: true
    },
    {
      id: 2,
      title: 'Clean Code',
      author: 'Robert Martin',
      genre: 'Programming',
      available: false
    }
  ];

  getBooks() {
    return this.books;
  }

  getBookById(id: number) {
    return this.books.find(book => book.id === id);
  }

  borrowBook(id: number) {
    const book = this.getBookById(id);
    if (book) {
      book.available = false;
    }
  }

  returnBook(id: number) {
    const book = this.getBookById(id);
    if (book) {
      book.available = true;
    }
  }
}
