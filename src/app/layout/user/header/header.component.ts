import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { Router, RouterModule } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';
import { FacadeService } from '../../../core/services/facade.service';
import { ICategoryResponse } from '../../../core/models/categoryResponse';
import { ICategory } from '../../../core/models/category';
import { fadeAnimationSearch } from '../../../shared/animations/fade';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { FormControl } from '@angular/forms';
import { IProduct } from '../../../core/models/product';
import { IProductResponse } from '../../../core/models/productResponse';

@Component({
  selector: 'app-header',
  imports: [SharedModule, RouterModule, MatMenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  animations: [fadeAnimationSearch],
})
export class HeaderComponent implements OnInit {
  @ViewChild('searchInput') searchInput: ElementRef;
  @ViewChild('searchContainer') searchContainer: ElementRef;
  categories: ICategory[];
  searchControl: FormControl;
  searchLoading = false;
  showSearchResults = false;
  searchResults: IProduct[];
  constructor(
    public readonly facade: FacadeService,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    this.getAllCategories();
    this.searchControl = new FormControl('');
    this.searchControl.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        filter((searchKey) => !!searchKey && searchKey.trim() != ''),
        switchMap((searchKey) =>
          this.facade.productsService.searchProducts(searchKey.trim())
        )
      )
      .subscribe((res: IProductResponse) => {
        this.searchResults = res.data.data;
        this.searchLoading = false;
      });
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
        this.facade.sharedService.categories.next(res.data);
      });
  }
  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent): void {
    const clickedInsideInput = this.searchInput?.nativeElement.contains(
      event.target
    );
    const clickedInsideContainer = this.searchContainer?.nativeElement.contains(
      event.target
    );
    if (
      clickedInsideInput &&
      this.searchResults &&
      this.searchResults.length > 0 &&
      this.searchControl.value
    ) {
      this.showSearchResults = true;
      this.searchLoading = false;
    }
    if (!clickedInsideContainer && !clickedInsideInput) {
      this.showSearchResults = false;
      this.searchLoading = false;
    }
  }
  onChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.value) {
      this.showSearchResults = false;
      this.searchLoading = false;
      this.searchResults = [];
    } else if (
      input.value &&
      this.searchResults &&
      this.searchResults.length > 0
    ) {
      this.showSearchResults = true;
      this.searchLoading = false;
    } else {
      this.showSearchResults = true;
      this.searchLoading = true;
    }
  }
  navigateToDetails(productId: number) {
    this.showSearchResults = false;
    setTimeout(() => {
      this.router.navigate(['product-details'], {
        queryParams: {
          productId,
        },
      });
    }, 0);
  }
  logout() {
    this.facade.authService.logout();
  }
  favoritePage() {
    this.router.navigate(['/favorite']);
  }
  shoppingCartPage() {
    this.router.navigate(['/cart']);
  }
}
