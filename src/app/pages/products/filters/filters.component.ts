import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { FacadeService } from '../../../core/services/facade.service';
import { ICategory } from '../../../core/models/category';
import { IBrand } from '../../../core/models/brand';
import { IBrandResponse } from '../../../core/models/brandResponse';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { RatingComponent } from '../../../shared/components/rating/rating.component';
import { CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-filters',
  imports: [
    MatCheckboxModule,
    MatButtonToggleModule,
    MatSliderModule,
    RatingComponent,
    CurrencyPipe,
    MatIconModule,
  ],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent implements OnInit, OnDestroy {
  @Input() selectedCategoriesIds: string[] = [];
  @Input() selectedBrandsIds: string[] = [];
  @Input() selectedStockType: boolean = false;
  @Input() selectedRatings: string[] = [];
  @Input() minPrice: number = 0;
  @Input() maxPrice: number = 3000;
  @Input() selectedMinPrice: number = this.minPrice;
  @Input() selectedMaxPrice: number = this.maxPrice;
  @Output() filtersChanged = new EventEmitter<any>();
  categories: ICategory[];
  brands: IBrand[];
  ratings = [
    { value: 5 },
    { value: 4 },
    { value: 3 },
    { value: 2 },
    { value: 1 },
  ];
  subscription: Subscription;
  constructor(private readonly facade: FacadeService) {}
  ngOnInit(): void {
    this.subscription = this.facade.sharedService.categories.subscribe(
      (categories: ICategory[]) => {
        if (categories) this.categories = categories;
      }
    );
    this.getAllBrands();
  }
  getAllBrands() {
    this.facade.sharedService
      .getAllBrands()
      .subscribe((res: IBrandResponse) => {
        this.brands = res.data;
      });
  }
  minPriceChange(event: any) {
    this.selectedMinPrice = event.value;
    this.applyFilters();
  }
  maxPriceChange(event: any) {
    this.selectedMaxPrice = event.value;
    this.applyFilters();
  }
  toggleRating(ratingValue: string) {
    const index = this.selectedRatings.indexOf(ratingValue);
    if (index == -1) {
      this.selectedRatings.push(ratingValue);
    } else {
      this.selectedRatings.splice(index, 1);
    }
    this.applyFilters();
  }
  toggleCategory(categoryId: string) {
    const index = this.selectedCategoriesIds.indexOf(categoryId);
    if (index == -1) {
      this.selectedCategoriesIds.push(categoryId);
    } else {
      this.selectedCategoriesIds.splice(index, 1);
    }
    this.applyFilters();
  }
  toggleBrand(brandId: string) {
    const index = this.selectedBrandsIds.indexOf(brandId);
    if (index == -1) {
      this.selectedBrandsIds.push(brandId);
    } else {
      this.selectedBrandsIds.splice(index, 1);
    }
    this.applyFilters();
  }
  toggleStock(value: boolean) {
    this.selectedStockType = value;
    this.applyFilters();
  }
  applyFilters() {
    const selectedFilters = {
      pageNumber: 1,
      categoryIds: this.selectedCategoriesIds,
      brandIds: this.selectedBrandsIds,
      inStock: this.selectedStockType,
      minPrice: this.selectedMinPrice,
      maxPrice: this.selectedMaxPrice,
      ratings: this.selectedRatings,
    };
    this.filtersChanged.emit(selectedFilters);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
