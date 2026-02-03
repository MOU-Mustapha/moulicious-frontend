import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAddProductResponse } from '../../../../core/models/productResponse';
import { IBrand } from '../../../../core/models/brand';
import { ICategory } from '../../../../core/models/category';
import { IBrandResponse } from '../../../../core/models/brandResponse';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';

@Component({
  selector: 'app-add-product',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.scss',
})
export class AddProductComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  productForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  currentDate: Date = new Date();
  brands: IBrand[];
  categories: ICategory[];
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getAllCategories();
    this.getAllBrands();
    this.formInit();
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
    formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.productsService
        .createProduct(formData)
        .subscribe((res: IAddProductResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Product has been added successfully'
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
