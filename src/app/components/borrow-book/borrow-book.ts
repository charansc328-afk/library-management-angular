import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-borrow-book',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './borrow-book.html'
})
export class BorrowBookComponent {

  form: any;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService
  ) {
    // ✅ SAFE: fb is available here
    this.form = this.fb.group({
      bookId: ['', Validators.required]
    });
  }

  borrow() {
    this.bookService.borrowBook(Number(this.form.value.bookId));
    alert('Book Borrowed Successfully');
  }
}
