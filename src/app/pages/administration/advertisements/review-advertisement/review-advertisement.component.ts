import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup } from '@angular/forms';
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
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Status } from '../../../../core/models/status';
import { IRejectAdvertisement } from '../../../../core/models/reject';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-advertisement',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-advertisement.component.html',
  styleUrl: './review-advertisement.component.scss',
})
export class ReviewAdvertisementComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  advertisementForm: FormGroup;
  categories: ICategory[];
  advertisementId: number;
  advertisementDetails: IAdvertisementDetails;
  reviewForm: FormGroup;
  headerToReview: string;
  selectedInput: string;
  previousComments: IAdvertisementComment[];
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
    this.getAllCategories();
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.advertisementId = +qParams.get('advertisementId')!;
      this.formInit();
      this.reviewFormInit();
      this.getAdvertisementDetails();
    });
  }
  formInit() {
    this.advertisementForm = this.fb.group({
      description: [null],
      categoryId: [null],
    });
    this.advertisementForm.disable();
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      imageComment: [null],
      categoryComment: [null],
      descriptionComment: [null],
    });
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
      });
  }
  getAdvertisementDetails() {
    this.facade.advertisementService
      .getAdvertisementById(+this.advertisementId)
      .subscribe({
        next: (res: IAdvertisementDetailsResponse) => {
          if (res.data.status != Status.pendingForReview) {
            this.router.navigate(
              ['/administration/advertisements/view-advertisement'],
              {
                queryParams: {
                  advertisementId: this.advertisementId,
                },
              }
            );
            return;
          }
          this.advertisementDetails = res.data;
          this.advertisementForm.controls['description'].setValue(
            res.data.description
          );
          this.advertisementForm.controls['categoryId'].setValue(
            res.data.categoryId
          );
        },
        error: () => {
          this.router.navigate(['/administration/advertisements']);
        },
      });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IAdvertisementComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    const commentFields = [
      'imageComment',
      'categoryComment',
      'descriptionComment',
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
      this.facade.advertisementService
        .approveAdvertisement(+this.advertisementId)
        .subscribe((res: IAddAdvertisementResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Advertisement has been approved successfully'
            );
            this.router.navigate(['/administration/advertisements']);
          }
        });
    } else {
      const model: IRejectAdvertisement = {
        overallComment: this.overallComment,
        imageComment: this.reviewForm.controls['imageComment'].value,
        categoryComment: this.reviewForm.controls['categoryComment'].value,
        descriptionComment:
          this.reviewForm.controls['descriptionComment'].value,
      };
      this.facade.advertisementService
        .rejectAdvertisement(+this.advertisementId, model)
        .subscribe((res: IAddAdvertisementResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Advertisement has been rejected successfully'
            );
            this.router.navigate(['/administration/advertisements']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/advertisements']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
