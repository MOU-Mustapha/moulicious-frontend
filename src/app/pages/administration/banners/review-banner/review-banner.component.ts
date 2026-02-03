import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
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
import { FormBuilder, FormGroup } from '@angular/forms';
import { Status } from '../../../../core/models/status';
import { IRejectBanner } from '../../../../core/models/reject';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-banner',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-banner.component.html',
  styleUrl: './review-banner.component.scss',
})
export class ReviewBannerComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  bannerDetails: IBannerDetails;
  bannerId: number;
  reviewForm: FormGroup;
  headerToReview: string;
  selectedInput: string;
  previousComments: IBannerComment[];
  selectedDecision: number;
  overallComment: any;
  disableApprove: boolean;
  showOverallComment: boolean = false;
  showDecisionError: boolean = false;
  showOverallError: boolean = false;
  statusEnum = Status;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.bannerId = +qParams.get('bannerId')!;
      this.reviewFormInit();
      this.getBannerDetails();
    });
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      imageComment: [null],
    });
  }
  getBannerDetails() {
    this.facade.bannersService.getBannerById(this.bannerId).subscribe({
      next: (res: IBannerDetailsResponse) => {
        if (res.data.status != Status.pendingForReview) {
          this.router.navigate(['/administration/banners/view-banner'], {
            queryParams: {
              bannerId: this.bannerId,
            },
          });
          return;
        }
        this.bannerDetails = res.data;
      },
      error: () => {
        this.router.navigate(['/administration/banners']);
      },
    });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IBannerComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    if (comment) {
      this.reviewForm.controls['imageComment'].setValue(comment);
      this.disableApprove = true;
      this.rejectRadio?.nativeElement.click();
      this.approveLabel.nativeElement.style.opacity = 0.5;
      this.approveLabel.nativeElement.style.pointerEvents = 'none';
    } else {
      this.reviewForm.controls['imageComment'].setValue(null);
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
      this.facade.bannersService
        .approveBanner(this.bannerId)
        .subscribe((res: IAddBannerResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Banner has been approved successfully'
            );
            this.router.navigate(['/administration/banners']);
          }
        });
    } else {
      const model: IRejectBanner = {
        overallComment: this.overallComment,
        imageComment: this.reviewForm.controls['imageComment'].value,
      };
      this.facade.bannersService
        .rejectBanner(this.bannerId, model)
        .subscribe((res: IAddBannerResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Banner has been rejected successfully'
            );
            this.router.navigate(['/administration/banners']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/banners']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
