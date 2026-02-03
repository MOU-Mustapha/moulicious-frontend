import { Component, OnInit } from '@angular/core';
import { FormManage } from '../../../../core/helpers/formsManage';
import { SharedModule } from '../../../../shared/shared.module';
import { Router, RouterModule } from '@angular/router';
import { IRole } from '../../../../core/models/role';
import { FacadeService } from '../../../../core/services/facade.service';
import { IRoleResponse } from '../../../../core/models/roleResponse';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { IAddUserResponse } from '../../../../core/models/userResponse';

@Component({
  selector: 'app-add-user',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss',
})
export class AddUserComponent extends FormManage implements OnInit {
  roles: IRole[];
  userForm: FormGroup;
  currentDate: Date = new Date();
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getAllRoles();
    this.formInit();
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
  submit() {
    if (this.isFormValid) {
      this.facade.usersService
        .createUser(this.FormValue)
        .subscribe((res: IAddUserResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'User has been added successfully'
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
}
