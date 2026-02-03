import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import {
  IBannerComment,
  IBannerDetails,
} from '../../../../core/models/bannerImage';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddBannerResponse,
  IBannerDetailsResponse,
} from '../../../../core/models/bannerImageResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';

@Component({
  selector: 'app-update-banner',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-banner.component.html',
  styleUrl: './update-banner.component.scss',
})
export class UpdateBannerComponent implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  bannerDetails: IBannerDetails;
  @Input('bannerId') bannerId: string;
  isImageChanged = false;
  statusEnum = Status;
  previousComments: IBannerComment[];
  headerToReview: string;
  constructor(
    private readonly facade: FacadeService,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getBannerDetails();
  }
  getBannerDetails() {
    this.facade.bannersService.getBannerById(+this.bannerId).subscribe({
      next: (res: IBannerDetailsResponse) => {
        this.bannerDetails = res.data;
        this.uploadedFile = res.data.image;
        this.imageToPreview = res.data.image;
      },
      error: () => {
        this.router.navigate(['/administration/banners']);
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
    if (!this.uploadedFile && !this.imageToPreview) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    formData.append('image', this.uploadedFile);
    if (this.isImageChanged) {
      this.facade.bannersService
        .updateBanner(+this.bannerId, formData)
        .subscribe((res: IAddBannerResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Banner has been updated successfully'
            );
            this.router.navigate(['/administration/banners']);
          }
        });
    } else {
      this.facade.dialogService.showDialog(
        'Error Found',
        'You must change the image to update'
      );
    }
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/banners']);
  }
}
