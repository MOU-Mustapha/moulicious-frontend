import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IBrand } from '../../../../core/models/brand';
import { ICategory } from '../../../../core/models/category';
import { FacadeService } from '../../../../core/services/facade.service';
import { IBrandResponse } from '../../../../core/models/brandResponse';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import { IAddProductResponse } from '../../../../core/models/productResponse';
import {
  IProductComment,
  IProductDetailsAdmin,
} from '../../../../core/models/productDetails';
import { IProductDetailsAdminResponse } from '../../../../core/models/productDetailsResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';

@Component({
  selector: 'app-update-product',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-product.component.html',
  styleUrl: './update-product.component.scss',
})
export class UpdateProductComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  productForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  brands: IBrand[];
  categories: ICategory[];
  productDetails: IProductDetailsAdmin;
  @Input('productId') productId: string;
  isImageChanged = false;
  statusEnum = Status;
  previousComments: IProductComment[];
  headerToReview: string;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.formInit();
    this.getAllCategories();
    this.getAllBrands();
    this.getProductDetails();
  }
  formInit() {
    this.productForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
      description: [null, [Validators.required, Validators.maxLength(250)]],
      originalPrice: [null, [Validators.required]],
      discountPercentage: [null],
      discountAmount: [null],
      stockQuantity: [null, [Validators.required]],
      categoryId: [null, [Validators.required]],
      brandId: [null, [Validators.required]],
    });
    this.setForm(this.productForm);
  }
  getProductDetails() {
    this.facade.productsService.getProductByIdAdmin(+this.productId).subscribe({
      next: (res: IProductDetailsAdminResponse) => {
        this.productDetails = res.data;
        this.uploadedFile = res.data.image;
        this.imageToPreview = res.data.image;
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
  onChangeInput(event: any) {
    this.isImageChanged = true;
    this.showImageError = false;
    this.uploadedFile = null;
    this.imageToPreview = null;
    this.uploadedFile = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imageToPreview = reader.result;
    };
    reader.readAsDataURL(this.uploadedFile);
    this.imageInput.nativeElement.value = '';
  }
  removeImage() {
    this.uploadedFile = null;
    this.imageToPreview = null;
    this.imageInput.nativeElement.value = '';
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  submit() {
    if (
      (!this.isFormValid && !this.uploadedFile && !this.imageToPreview) ||
      (!this.uploadedFile && !this.imageToPreview)
    ) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    Object.keys(this.productForm.controls).forEach((key) => {
      const value = this.productForm.get(key)?.value;
      if (value) {
        formData.append(key, value);
      }
    });
    if (this.isImageChanged) formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.productsService
        .updateProduct(+this.productId, formData)
        .subscribe((res: IAddProductResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Product has been updated successfully'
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
}
