import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IBrand } from '../../../../core/models/brand';
import { ICategory } from '../../../../core/models/category';
import {
  IProductComment,
  IProductDetailsAdmin,
} from '../../../../core/models/productDetails';
import { FacadeService } from '../../../../core/services/facade.service';
import { FormManage } from '../../../../core/helpers/formsManage';
import { IProductDetailsAdminResponse } from '../../../../core/models/productDetailsResponse';
import { IBrandResponse } from '../../../../core/models/brandResponse';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import { Status } from '../../../../core/models/status';
import { IAddProductResponse } from '../../../../core/models/productResponse';
import { IRejectProduct } from '../../../../core/models/reject';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-product',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-product.component.html',
  styleUrl: './review-product.component.scss',
})
export class ReviewProductComponent
  extends FormManage
  implements OnInit, OnDestroy
{
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  productForm: FormGroup;
  brands: IBrand[];
  categories: ICategory[];
  productDetails: IProductDetailsAdmin;
  productId: number;
  reviewForm: FormGroup;
  headerToReview: string;
  selectedInput: string;
  previousComments: IProductComment[];
  selectedDecision: number;
  overallComment: any;
  disableApprove: boolean;
  showOverallComment: boolean = false;
  showDecisionError: boolean = false;
  showOverallError: boolean = false;
  subscription: Subscription;
  statusEnum = Status;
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
      this.reviewFormInit();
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
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      nameComment: [null],
      imageComment: [null],
      descriptionComment: [null],
      priceComment: [null],
      discountPercentageComment: [null],
      discountAmountComment: [null],
      stockQuantityComment: [null],
      categoryComment: [null],
      brandComment: [null],
    });
  }
  getProductDetails() {
    this.facade.productsService.getProductByIdAdmin(this.productId).subscribe({
      next: (res: IProductDetailsAdminResponse) => {
        if (res.data.status != Status.pendingForReview) {
          this.router.navigate(['/administration/products/view-product'], {
            queryParams: {
              productId: this.productId,
            },
          });
          return;
        }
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
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IProductComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    const commentFields = [
      'nameComment',
      'imageComment',
      'descriptionComment',
      'priceComment',
      'discountPercentageComment',
      'discountAmountComment',
      'stockQuantityComment',
      'categoryComment',
      'brandComment',
    ];
    if (this.selectedInput && commentFields.includes(this.selectedInput)) {
      this.reviewForm.controls[this.selectedInput].setValue(comment || null);
    }
    if (comment) {
      this.disableApprove = true;
      this.rejectRadio?.nativeElement.click();
      this.approveLabel.nativeElement.style.opacity = 0.5;
      this.approveLabel.nativeElement.style.pointerEvents = 'none';
    }
    const hasAnyComment = commentFields.some(
      (field) => !!this.reviewForm.controls[field].value
    );
    if (!hasAnyComment) {
      this.disableApprove = false;
      this.approveLabel.nativeElement.style.opacity = 1;
      this.approveLabel.nativeElement.style.pointerEvents = 'auto';
    }
  }
  onDecisionChange(event: any) {
    this.showDecisionError = false;
    this.showOverallError = false;
    if (event.target.value === '1') {
      this.selectedDecision = 1;
      this.showOverallComment = true;
      this.rejectLabel.nativeElement.classList.add('active-reject');
      this.approveLabel.nativeElement.classList.remove('active-approve');
    } else {
      this.selectedDecision = 0;
      this.showOverallComment = false;
      this.overallComment = null;
      this.approveLabel.nativeElement.classList.add('active-approve');
      this.rejectLabel.nativeElement.classList.remove('active-reject');
    }
  }
  onChangeOverallComment() {
    if (this.overallComment) {
      this.showOverallError = false;
    } else {
      this.showOverallError = true;
    }
  }
  SubmitReview() {
    if (![0, 1].includes(this.selectedDecision)) {
      this.showDecisionError = true;
      return;
    }
    if (this.selectedDecision == 1 && !this.overallComment) {
      this.showOverallError = true;
      return;
    }
    if (this.selectedDecision == 0) {
      this.facade.productsService
        .approveProduct(this.productId)
        .subscribe((res: IAddProductResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Product has been approved successfully'
            );
            this.router.navigate(['/administration/products']);
          }
        });
    } else {
      const model: IRejectProduct = {
        overallComment: this.overallComment,
        nameComment: this.reviewForm.controls['nameComment'].value,
        imageComment: this.reviewForm.controls['imageComment'].value,
        descriptionComment:
          this.reviewForm.controls['descriptionComment'].value,
        priceComment: this.reviewForm.controls['priceComment'].value,
        discountPercentageComment:
          this.reviewForm.controls['discountPercentageComment'].value,
        discountAmountComment:
          this.reviewForm.controls['discountAmountComment'].value,
        stockQuantityComment:
          this.reviewForm.controls['stockQuantityComment'].value,
        categoryComment: this.reviewForm.controls['categoryComment'].value,
        brandComment: this.reviewForm.controls['brandComment'].value,
      };
      this.facade.productsService
        .rejectProduct(this.productId, model)
        .subscribe((res: IAddProductResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Product has been rejected successfully'
            );
            this.router.navigate(['/administration/products']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/products']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
