import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { calculatePaginationPages } from '../../utils/pagination.util';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 0;
  @Input() maxPages: number = 7;
  @Input() ariaLabel: string = 'Paginação';
  
  @Output() pageChange = new EventEmitter<number>();

  get pages(): (number | string)[] {
    return calculatePaginationPages(this.currentPage, this.totalPages, this.maxPages);
  }

  onPageClick(page: number | string): void {
    if (typeof page === 'number') {
      this.pageChange.emit(page);
    }
  }

  isPageActive(page: number | string): boolean {
    return typeof page === 'number' && page === this.currentPage;
  }

  isPageDisabled(page: number | string): boolean {
    return typeof page === 'string';
  }

  canGoPrevious(): boolean {
    return this.currentPage > 1;
  }

  canGoNext(): boolean {
    return this.currentPage < this.totalPages;
  }

  goPrevious(): void {
    if (this.canGoPrevious()) {
      this.pageChange.emit(this.currentPage - 1);
    }
  }

  goNext(): void {
    if (this.canGoNext()) {
      this.pageChange.emit(this.currentPage + 1);
    }
  }
}

