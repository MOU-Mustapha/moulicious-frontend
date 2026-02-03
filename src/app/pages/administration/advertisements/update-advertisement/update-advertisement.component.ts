import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ICategory } from '../../../../core/models/category';
import {
  IAdvertisementComment,
  IAdvertisementDetails,
} from '../../../../core/models/advertisement';
import { FacadeService } from '../../../../core/services/facade.service';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import {
  IAddAdvertisementResponse,
  IAdvertisementDetailsResponse,
} from '../../../../core/models/advertisementResponse';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';

@Component({
  selector: 'app-update-advertisement',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-advertisement.component.html',
  styleUrl: './update-advertisement.component.scss',
})
export class UpdateAdvertisementComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  advertisementForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  currentDate: Date = new Date();
  categories: ICategory[];
  @Input('advertisementId') advertisementId: string;
  advertisementDetails: IAdvertisementDetails;
  isImageChanged = false;
  statusEnum = Status;
  previousComments: IAdvertisementComment[];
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
    this.getAllCategories();
    this.getAdvertisementDetails();
  }
  formInit() {
    this.advertisementForm = this.fb.group({
      description: [null, [Validators.required, Validators.maxLength(50)]],
      categoryId: [null, [Validators.required]],
    });
    this.setForm(this.advertisementForm);
  }
  getAdvertisementDetails() {
    this.facade.advertisementService
      .getAdvertisementById(+this.advertisementId)
      .subscribe({
        next: (res: IAdvertisementDetailsResponse) => {
          this.advertisementDetails = res.data;
          this.uploadedFile = res.data.image;
          this.imageToPreview = res.data.image;
          this.setDataToForm(res.data);
        },
        error: () => {
          this.router.navigate(['/administration/advertisements']);
        },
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
  submit() {
    if (
      (!this.isFormValid && !this.uploadedFile && !this.imageToPreview) ||
      (!this.uploadedFile && !this.imageToPreview)
    ) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    formData.append('description', this.FormValue.description);
    formData.append('categoryId', this.FormValue.categoryId);
    if (this.isImageChanged) formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.advertisementService
        .updateAdvertisement(+this.advertisementId, formData)
        .subscribe((res: IAddAdvertisementResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Advertisement has been updated successfully'
            );
            this.router.navigate(['/administration/advertisements']);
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
    this.router.navigate(['/administration/advertisements']);
  }
}
