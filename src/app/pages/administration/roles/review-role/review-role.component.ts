import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IRoleComment, IRoleDetails } from '../../../../core/models/role';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddRoleResponse,
  IRoleDetailsResponse,
} from '../../../../core/models/roleResponse';
import { SharedModule } from '../../../../shared/shared.module';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { IRejectRole } from '../../../../core/models/reject';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-role',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-role.component.html',
  styleUrl: './review-role.component.scss',
})
export class ReviewRoleComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  roleForm: FormGroup;
  reviewForm: FormGroup;
  roleId: number;
  roleDetails: IRoleDetails;
  headerToReview: string;
  selectedInput: string;
  previousComments: IRoleComment[];
  selectedDecision: number;
  overallComment: any;
  disableApprove: boolean;
  showOverallComment: boolean = false;
  showDecisionError: boolean = false;
  showOverallError: boolean = false;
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
      this.roleId = +qParams.get('roleId')!;
      this.formInit();
      this.reviewFormInit();
      this.getRoleDetails();
    });
  }
  formInit() {
    this.roleForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      nameComment: [null],
    });
  }
  getRoleDetails() {
    this.facade.rolesService.getRoleById(this.roleId).subscribe({
      next: (res: IRoleDetailsResponse) => {
        if (res.data.status != Status.pendingForReview) {
          this.router.navigate(['/administration/roles/view-role'], {
            queryParams: {
              roleId: this.roleId,
            },
          });
          return;
        }
        this.roleDetails = res.data;
        this.roleForm.controls['name'].setValue(res.data.name);
      },
      error: () => {
        this.router.navigate(['/administration/roles']);
      },
    });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IRoleComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    if (comment) {
      this.reviewForm.controls['nameComment'].setValue(comment);
      this.disableApprove = true;
      this.rejectRadio?.nativeElement.click();
      this.approveLabel.nativeElement.style.opacity = 0.5;
      this.approveLabel.nativeElement.style.pointerEvents = 'none';
    } else {
      this.reviewForm.controls['nameComment'].setValue(null);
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
      this.facade.rolesService
        .approveRole(this.roleId)
        .subscribe((res: IAddRoleResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Role has been approved successfully'
            );
            this.router.navigate(['/administration/roles']);
          }
        });
    } else {
      const model: IRejectRole = {
        overallComment: this.overallComment,
        nameComment: this.reviewForm.controls['nameComment'].value,
      };
      this.facade.rolesService
        .rejectRole(this.roleId, model)
        .subscribe((res: IAddRoleResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Role has been rejected successfully'
            );
            this.router.navigate(['/administration/roles']);
          }
        });
    }
  }
  onChangeOverallComment() {
    if (this.overallComment) {
      this.showOverallError = false;
    } else {
      this.showOverallError = true;
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/roles']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
