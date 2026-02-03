import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  ICategoryComment,
  ICategoryDetails,
} from '../../../../core/models/category';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddCategoryResponse,
  ICategoryDetailsResponse,
} from '../../../../core/models/categoryResponse';
import { SharedModule } from '../../../../shared/shared.module';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';

@Component({
  selector: 'app-update-category',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-category.component.html',
  styleUrl: './update-category.component.scss',
})
export class UpdateCategoryComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  categoryForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  categoryDetails: ICategoryDetails;
  @Input('categoryId') categoryId: string;
  isImageChanged = false;
  statusEnum = Status;
  previousComments: ICategoryComment[];
  headerToReview: string;
  constructor(
    private readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.formInit();
    this.getCategoryDetails();
  }
  formInit() {
    this.categoryForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.setForm(this.categoryForm);
  }
  getCategoryDetails() {
    this.facade.categoriesService
      .getCategoryByIdAdmin(+this.categoryId)
      .subscribe({
        next: (res: ICategoryDetailsResponse) => {
          this.categoryDetails = res.data;
          this.uploadedFile = res.data.image;
          this.imageToPreview = res.data.image;
          this.categoryForm.controls['name'].setValue(res.data.name);
        },
        error: () => {
          this.router.navigate(['/administration/categories']);
        },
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
  submit() {
    if (
      (!this.isFormValid && !this.uploadedFile && !this.imageToPreview) ||
      (!this.uploadedFile && !this.imageToPreview)
    ) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    formData.append('name', this.FormValue.name);
    if (this.isImageChanged) formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.categoriesService
        .updateCategory(+this.categoryId, formData)
        .subscribe((res: IAddCategoryResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Category has been updated successfully'
            );
            this.router.navigate(['/administration/categories']);
          }
        });
    }
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/categories']);
  }
}
