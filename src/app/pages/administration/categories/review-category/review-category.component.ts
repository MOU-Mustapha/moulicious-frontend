import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  ICategoryComment,
  ICategoryDetails,
} from '../../../../core/models/category';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddCategoryResponse,
  ICategoryDetailsResponse,
} from '../../../../core/models/categoryResponse';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Status } from '../../../../core/models/status';
import { IRejectCategory } from '../../../../core/models/reject';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-category',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-category.component.html',
  styleUrl: './review-category.component.scss',
})
export class ReviewCategoryComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  categoryId: number;
  categoryDetails: ICategoryDetails;
  categoryForm: FormGroup;
  reviewForm: FormGroup;
  headerToReview: string;
  selectedInput: string;
  previousComments: ICategoryComment[];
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
      this.categoryId = +qParams.get('categoryId')!;
      this.formInit();
      this.reviewFormInit();
      this.getCategoryDetails();
    });
  }
  formInit() {
    this.categoryForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      nameComment: [null],
      imageComment: [null],
    });
  }
  getCategoryDetails() {
    this.facade.categoriesService
      .getCategoryByIdAdmin(this.categoryId)
      .subscribe({
        next: (res: ICategoryDetailsResponse) => {
          if (res.data.status != Status.pendingForReview) {
            this.router.navigate(['/administration/categories/view-category'], {
              queryParams: {
                categoryId: this.categoryId,
              },
            });
            return;
          }
          this.categoryDetails = res.data;
          this.categoryForm.controls['name'].setValue(res.data.name);
        },
        error: () => {
          this.router.navigate(['/administration/categories']);
        },
      });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: ICategoryComment[]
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
      this.facade.categoriesService
        .approveCategory(this.categoryId)
        .subscribe((res: IAddCategoryResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Category has been approved successfully'
            );
            this.router.navigate(['/administration/categories']);
          }
        });
    } else {
      const model: IRejectCategory = {
        overallComment: this.overallComment,
        nameComment: this.reviewForm.controls['nameComment'].value,
        imageComment: this.reviewForm.controls['imageComment'].value,
      };
      this.facade.categoriesService
        .rejectCategory(this.categoryId, model)
        .subscribe((res: IAddCategoryResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Category has been rejected successfully'
            );
            this.router.navigate(['/administration/categories']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/categories']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
