import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-pagination',
  imports: [MatIconModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent {
  @Input({ required: true }) totalCount: number;
  @Input({ required: true }) currentPage: number;
  @Input({ required: true }) pageSize: number;
  @Output() pageChanged = new EventEmitter<number>();
  get totalPages() {
    return Math.ceil(this.totalCount / this.pageSize);
  }
  getPaginationPagesArray(): number[] {
    let pages: number[] = [];
    if (this.currentPage <= 3) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
        if (i == 4) break;
      }
      pages.push(0, this.totalPages);
    } else if (this.currentPage >= this.totalPages - 3) {
      pages.push(
        1,
        0,
        this.totalPages - 3,
        this.totalPages - 2,
        this.totalPages - 1,
        this.totalPages
      );
    } else {
      pages.push(
        1,
        0,
        this.currentPage - 1,
        this.currentPage,
        this.currentPage + 1,
        0,
        this.totalPages
      );
    }
    return pages;
  }
  onPageChange(page: number) {
    if (page > 0 && page <= this.totalCount) {
      window.scrollTo({ behavior: 'smooth', top: 0 });
      this.currentPage = page;
      this.pageChanged.emit(page);
    }
  }
}
