import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.css'
})
export class SearchInputComponent implements OnInit {
  @Input() placeholder: string = 'Buscar...';
  @Input() debounceTime: number = 500;
  @Input() minLength: number = 0;
  
  @Output() searchChange = new EventEmitter<string>();
  @Output() searchClear = new EventEmitter<void>();

  searchControl = new FormControl('');

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(this.debounceTime),
        distinctUntilChanged()
      )
      .subscribe(value => {
        const query = value || '';
        if (query.length >= this.minLength) {
          this.searchChange.emit(query);
        } else if (query.length === 0) {
          this.searchClear.emit();
        }
      });
  }

  onClear(): void {
    this.searchControl.setValue('');
    this.searchClear.emit();
  }

  get hasValue(): boolean {
    return !!this.searchControl.value;
  }
}

