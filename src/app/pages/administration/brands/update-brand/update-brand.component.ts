import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IBrandComment, IBrandDetails } from '../../../../core/models/brand';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddBrandResponse,
  IBrandDetailsResponse,
} from '../../../../core/models/brandResponse';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { SharedModule } from '../../../../shared/shared.module';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';

@Component({
  selector: 'app-update-brand',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-brand.component.html',
  styleUrl: './update-brand.component.scss',
})
export class UpdateBrandComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  brandForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  brandDetails: IBrandDetails;
  @Input('brandId') brandId: string;
  isImageChanged = false;
  statusEnum = Status;
  previousComments: IBrandComment[];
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
    this.getBrandDetails();
  }
  formInit() {
    this.brandForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.setForm(this.brandForm);
  }
  getBrandDetails() {
    this.facade.brandsService.getBrandByIdAdmin(+this.brandId).subscribe({
      next: (res: IBrandDetailsResponse) => {
        this.brandDetails = res.data;
        this.uploadedFile = res.data.image;
        this.imageToPreview = res.data.image;
        this.brandForm.controls['name'].setValue(res.data.name);
      },
      error: () => {
        this.router.navigate(['/administration/brands']);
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
      this.facade.brandsService
        .updateBrand(+this.brandId, formData)
        .subscribe((res: IAddBrandResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Brand has been updated successfully'
            );
            this.router.navigate(['/administration/brands']);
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
    this.router.navigate(['/administration/brands']);
  }
}
