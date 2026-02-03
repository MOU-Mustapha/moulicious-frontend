import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { IBrandComment, IBrandDetails } from '../../../../core/models/brand';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddBrandResponse,
  IBrandDetailsResponse,
} from '../../../../core/models/brandResponse';
import { IRejectBrand } from '../../../../core/models/reject';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-brand',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-brand.component.html',
  styleUrl: './review-brand.component.scss',
})
export class ReviewBrandComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  brandId: number;
  brandDetails: IBrandDetails;
  brandForm: FormGroup;
  reviewForm: FormGroup;
  headerToReview: string;
  selectedInput: string;
  previousComments: IBrandComment[];
  selectedDecision: number;
  overallComment: any;
  disableApprove: boolean;
  showOverallComment: boolean = false;
  showDecisionError: boolean = false;
  showOverallError: boolean = false;
  statusEnum = Status;
  subscription: Subscription;
  constructor(
    private readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.brandId = +qParams.get('brandId')!;
      this.formInit();
      this.reviewFormInit();
      this.getBrandDetails();
    });
  }
  formInit() {
    this.brandForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      nameComment: [null],
      imageComment: [null],
    });
  }
  getBrandDetails() {
    this.facade.brandsService.getBrandByIdAdmin(this.brandId).subscribe({
      next: (res: IBrandDetailsResponse) => {
        if (res.data.status != Status.pendingForReview) {
          this.router.navigate(['/administration/brands/view-brand'], {
            queryParams: {
              brandId: this.brandId,
            },
          });
          return;
        }
        this.brandDetails = res.data;
        this.brandForm.controls['name'].setValue(res.data.name);
      },
      error: () => {
        this.router.navigate(['/administration/brands']);
      },
    });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IBrandComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    const commentFields = ['nameComment', 'imageComment'];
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
      this.facade.brandsService
        .approveBrand(this.brandId)
        .subscribe((res: IAddBrandResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Brand has been approved successfully'
            );
            this.router.navigate(['/administration/brands']);
          }
        });
    } else {
      const model: IRejectBrand = {
        overallComment: this.overallComment,
        nameComment: this.reviewForm.controls['nameComment'].value,
        imageComment: this.reviewForm.controls['imageComment'].value,
      };
      this.facade.brandsService
        .rejectBrand(this.brandId, model)
        .subscribe((res: IAddBrandResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Brand has been rejected successfully'
            );
            this.router.navigate(['/administration/brands']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/brands']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
