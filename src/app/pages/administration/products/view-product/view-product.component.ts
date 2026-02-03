import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormManage } from '../../../../core/helpers/formsManage';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IBrand } from '../../../../core/models/brand';
import { ICategory } from '../../../../core/models/category';
import { FacadeService } from '../../../../core/services/facade.service';
import { IBrandResponse } from '../../../../core/models/brandResponse';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import {
  IProductComment,
  IProductDetailsAdmin,
} from '../../../../core/models/productDetails';
import { IProductDetailsAdminResponse } from '../../../../core/models/productDetailsResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-product',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-product.component.html',
  styleUrl: './view-product.component.scss',
})
export class ViewProductComponent
  extends FormManage
  implements OnInit, OnDestroy
{
  productForm: FormGroup;
  brands: IBrand[];
  categories: ICategory[];
  productDetails: IProductDetailsAdmin;
  productId: number;
  statusEnum = Status;
  previousComments: IProductComment[];
  headerToReview: string;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getAllCategories();
    this.getAllBrands();
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.productId = +qParams.get('productId')!;
      this.formInit();
      this.getProductDetails();
    });
  }
  formInit() {
    this.productForm = this.fb.group({
      name: [null],
      description: [null],
      originalPrice: [null],
      discountPercentage: [null],
      discountAmount: [null],
      stockQuantity: [null],
      categoryId: [null],
      brandId: [null],
    });
    this.setForm(this.productForm);
    this.productForm.disable();
  }
  getProductDetails() {
    this.facade.productsService.getProductByIdAdmin(this.productId).subscribe({
      next: (res: IProductDetailsAdminResponse) => {
        this.productDetails = res.data;
        this.setDataToForm(res.data);
      },
      error: () => {
        this.router.navigate(['/administration/products']);
      },
    });
  }
  getAllBrands() {
    this.facade.sharedService
      .getAllBrands()
      .subscribe((res: IBrandResponse) => {
        this.brands = res.data;
      });
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
      });
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/products']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
