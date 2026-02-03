import { Component, Input, OnInit } from '@angular/core';
import { SharedModule } from '../../../../shared/shared.module';
import { Router, RouterModule } from '@angular/router';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { FormManage } from '../../../../core/helpers/formsManage';
import { IRole } from '../../../../core/models/role';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import { IRoleResponse } from '../../../../core/models/roleResponse';
import {
  IAddUserResponse,
  IUserDetailsResponse,
} from '../../../../core/models/userResponse';
import { IUserComment, IUserDetails } from '../../../../core/models/user';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';

@Component({
  selector: 'app-update-user',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-user.component.html',
  styleUrl: './update-user.component.scss',
})
export class UpdateUserComponent extends FormManage implements OnInit {
  roles: IRole[];
  userForm: FormGroup;
  @Input('userId') userId: string;
  userDetails: IUserDetails;
  statusEnum = Status;
  previousComments: IUserComment[];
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
    this.getAllRoles();
    this.formInit();
    this.getUserDetails();
  }
  formInit() {
    this.userForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
      email: [null, [Validators.required, Validators.email]],
      roleId: [null, Validators.required],
    });
    this.setForm(this.userForm);
  }
  getAllRoles() {
    this.facade.usersService.getRoles().subscribe((res: IRoleResponse) => {
      if (res.data) {
        this.roles = res.data;
      }
    });
  }
  getUserDetails() {
    this.facade.usersService.getUserById(+this.userId).subscribe({
      next: (res: IUserDetailsResponse) => {
        this.userDetails = res.data;
        this.setDataToForm(res.data);
      },
      error: () => {
        this.router.navigate(['/administration/users']);
      },
    });
  }
  submit() {
    if (this.isFormValid) {
      this.facade.usersService
        .updateUser(+this.userId, this.FormValue)
        .subscribe((res: IAddUserResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'User has been updated successfully'
            );
            this.router.navigate(['/administration/users']);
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
    this.router.navigate(['/administration/users']);
  }
}
