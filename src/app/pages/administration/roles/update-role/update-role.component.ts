import { Component, Input, OnInit } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormManage } from '../../../../core/helpers/formsManage';
import { IRoleComment, IRoleDetails } from '../../../../core/models/role';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import {
  IAddRoleResponse,
  IRoleDetailsResponse,
} from '../../../../core/models/roleResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';

@Component({
  selector: 'app-update-role',
  imports: [
    SharedModule,
    RouterModule,
    FieldErrorComponent,
    ReviewDialogComponent,
  ],
  templateUrl: './update-role.component.html',
  styleUrl: './update-role.component.scss',
})
export class UpdateRoleComponent extends FormManage implements OnInit {
  roleForm: FormGroup;
  @Input('roleId') roleId: string;
  roleDetails: IRoleDetails;
  statusEnum = Status;
  previousComments: IRoleComment[];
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
    this.getRoleDetails();
  }
  formInit() {
    this.roleForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.setForm(this.roleForm);
  }
  getRoleDetails() {
    this.facade.rolesService.getRoleById(+this.roleId).subscribe({
      next: (res: IRoleDetailsResponse) => {
        this.roleDetails = res.data;
        this.setDataToForm(res.data);
      },
      error: () => {
        this.router.navigate(['/administration/roles']);
      },
    });
  }
  submit() {
    if (this.isFormValid) {
      this.facade.rolesService
        .updateRole(+this.roleId, this.FormValue)
        .subscribe((res: IAddRoleResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Role has been updated successfully'
            );
            this.router.navigate(['/administration/roles']);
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
    this.router.navigate(['/administration/roles']);
  }
}
