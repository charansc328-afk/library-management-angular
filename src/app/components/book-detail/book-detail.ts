import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BookService } from '../services/book.service';



@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './book-detail.html'
})
export class BookDetailComponent {
  book: any;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.bookService.getBookById(id);
  }
}
