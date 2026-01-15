import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { BookService } from '../services/book.service';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],
  templateUrl: './book-list.html'
})
export class BookListComponent {

  books: Book[] = [];

  constructor(private bookService: BookService) {
    // SAFE: constructor runs after DI
    this.books = this.bookService.getBooks();
  }
}
