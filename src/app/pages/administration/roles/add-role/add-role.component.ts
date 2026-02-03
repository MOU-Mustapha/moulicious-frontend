import { Component, OnInit } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAddRoleResponse } from '../../../../core/models/roleResponse';

@Component({
  selector: 'app-add-role',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-role.component.html',
  styleUrl: './add-role.component.scss',
})
export class AddRoleComponent extends FormManage implements OnInit {
  roleForm: FormGroup;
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
    this.formInit();
  }
  formInit() {
    this.roleForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.setForm(this.roleForm);
  }
  submit() {
    if (this.isFormValid) {
      this.facade.rolesService
        .createRole(this.FormValue)
        .subscribe((res: IAddRoleResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Role has been added successfully'
            );
            this.router.navigate(['/administration/roles']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/roles']);
  }
}
