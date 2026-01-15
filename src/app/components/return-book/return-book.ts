import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BookService } from '../services/book.service';


@Component({
  selector: 'app-return-book',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './return-book.html'
})
export class ReturnBookComponent {
  bookId!: number;

  constructor(private bookService: BookService) {}

  returnBook() {
    this.bookService.returnBook(this.bookId);
    alert('Book Returned Successfully');
  }
}
