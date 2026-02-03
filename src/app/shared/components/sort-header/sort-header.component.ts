import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sort-header',
  imports: [MatSelectModule, MatFormFieldModule, MatIconModule],
  templateUrl: './sort-header.component.html',
  styleUrl: './sort-header.component.scss',
})
export class SortHeaderComponent {
  @Input() productsCount: number;
  @Input() pageSize: number = 9;
  @Input() orderBy: string = 'Newest';
  readonly showOptions: number[] = [9, 18, 27, 45, 90];
  readonly sortOptions: any[] = [
    { label: 'Newest', columnName: 'ModifiedDate', asc: false },
    { label: 'Price: Low to high', columnName: 'OriginalPrice', asc: true },
    { label: 'Price: High to low', columnName: 'OriginalPrice', asc: false },
    { label: 'Rating', columnName: 'AverageRating', asc: false },
  ];
  @Output() sortHeaderChanges = new EventEmitter<any>();
  itemsToShowChange(event: any) {
    this.pageSize = event.value;
    this.applyChanges(false);
  }
  sortByChange(event: any) {
    this.orderBy = event.value;
    this.applyChanges(true);
  }
  applyChanges(withOrder: boolean) {
    let sortFilter;
    if (withOrder) {
      const sortRow = this.sortOptions.find((row) => row.label == this.orderBy);
      sortFilter = {
        pageSize: this.pageSize,
        orderBy: sortRow.columnName,
        orderLabel: sortRow.label,
        asc: sortRow.asc,
      };
    } else {
      sortFilter = {
        pageSize: this.pageSize,
      };
    }
    this.sortHeaderChanges.emit(sortFilter);
  }
  resetFilters() {
    this.sortHeaderChanges.emit(null);
  }
}
