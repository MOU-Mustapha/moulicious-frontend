import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { IUserComment, IUserDetails } from '../../../../core/models/user';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IRole } from '../../../../core/models/role';
import { FacadeService } from '../../../../core/services/facade.service';
import { IRoleResponse } from '../../../../core/models/roleResponse';
import {
  IAddUserResponse,
  IUserDetailsResponse,
} from '../../../../core/models/userResponse';
import { IRejectUser } from '../../../../core/models/reject';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-review-user',
  imports: [
    SharedModule,
    RouterModule,
    ReviewDialogComponent,
    FieldErrorComponent,
  ],
  templateUrl: './review-user.component.html',
  styleUrl: './review-user.component.scss',
})
export class ReviewUserComponent implements OnInit, OnDestroy {
  @ViewChild('approveLabel') approveLabel: any;
  @ViewChild('rejectLabel') rejectLabel: any;
  @ViewChild('rejectRadio') rejectRadio: any;
  roles: IRole[];
  userForm: FormGroup;
  reviewForm: FormGroup;
  userId: number;
  userDetails: IUserDetails;
  headerToReview: string;
  selectedInput: string;
  previousComments: IUserComment[];
  selectedDecision: number;
  overallComment: any;
  disableApprove: boolean;
  showOverallComment: boolean = false;
  showDecisionError: boolean = false;
  showOverallError: boolean = false;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getAllRoles();
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.userId = +qParams.get('userId')!;
      this.formInit();
      this.reviewFormInit();
      this.getUserDetails();
    });
  }
  formInit() {
    this.userForm = this.fb.group({
      name: [null],
      email: [null],
      roleId: [null],
    });
    this.userForm.disable();
  }
  reviewFormInit() {
    this.reviewForm = this.fb.group({
      nameComment: [null],
      emailComment: [null],
      roleComment: [null],
    });
  }
  getAllRoles() {
    this.facade.usersService.getRoles().subscribe((res: IRoleResponse) => {
      if (res.data) {
        this.roles = res.data;
      }
    });
  }
  getUserDetails() {
    this.facade.usersService.getUserById(this.userId).subscribe({
      next: (res: IUserDetailsResponse) => {
        if (res.data.status != Status.pendingForReview) {
          this.router.navigate(['/administration/users/view-user'], {
            queryParams: {
              userId: this.userId,
            },
          });
          return;
        }
        this.userDetails = res.data;
        this.userForm.controls['name'].setValue(res.data.name);
        this.userForm.controls['email'].setValue(res.data.email);
        this.userForm.controls['roleId'].setValue(res.data.roleId);
      },
      error: () => {
        this.router.navigate(['/administration/users']);
      },
    });
  }
  showReview(
    header: string,
    formFieldName: string,
    previousComments: IUserComment[]
  ) {
    this.headerToReview = header;
    this.selectedInput = formFieldName;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  onSubmitComment(comment: string) {
    const commentFields = ['nameComment', 'emailComment', 'roleComment'];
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
      this.facade.usersService
        .approveUser(this.userId)
        .subscribe((res: IAddUserResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'User has been approved successfully'
            );
            this.router.navigate(['/administration/users']);
          }
        });
    } else {
      const model: IRejectUser = {
        overallComment: this.overallComment,
        nameComment: this.reviewForm.controls['nameComment'].value,
        emailComment: this.reviewForm.controls['emailComment'].value,
        roleComment: this.reviewForm.controls['roleComment'].value,
      };
      this.facade.usersService
        .rejectUser(this.userId, model)
        .subscribe((res: IAddUserResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'User has been rejected successfully'
            );
            this.router.navigate(['/administration/users']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/users']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
