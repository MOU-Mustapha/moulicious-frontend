import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { IRole } from '../../../../core/models/role';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IUserComment, IUserDetails } from '../../../../core/models/user';
import { FacadeService } from '../../../../core/services/facade.service';
import { IRoleResponse } from '../../../../core/models/roleResponse';
import { IUserDetailsResponse } from '../../../../core/models/userResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-user',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-user.component.html',
  styleUrl: './view-user.component.scss',
})
export class ViewUserComponent implements OnInit, OnDestroy {
  roles: IRole[];
  userForm: FormGroup;
  userId: number;
  userDetails: IUserDetails;
  statusEnum = Status;
  previousComments: IUserComment[];
  headerToReview: string;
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
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/users']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
