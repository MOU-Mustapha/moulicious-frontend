import { Component, OnInit } from '@angular/core';
import { FieldErrorComponent } from '../../../shared/components/field-error/field-error.component';
import { SharedModule } from '../../../shared/shared.module';
import { FormManage } from '../../../core/helpers/formsManage';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { FacadeService } from '../../../core/services/facade.service';
import { Router } from '@angular/router';
import { IChangePassword } from '../../../core/models/changePassword';
import { IAuthResponse } from '../../../core/models/authResponse';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-change-password',
  imports: [SharedModule, FieldErrorComponent],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class ChangePasswordComponent extends FormManage implements OnInit {
  changePasswordForm: FormGroup;
  showOldPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly facade: FacadeService,
    private readonly titleService: Title
  ) {
    super();
  }
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Change Password');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.initForm();
  }
  initForm() {
    this.changePasswordForm = this.fb.group(
      {
        oldPassword: [null, [Validators.required]],
        newPassword: [null, [Validators.required]],
        confirmNewPassword: [null, [Validators.required]],
      },
      { validators: this.matchFields('newPassword', 'confirmNewPassword') }
    );
    this.setForm(this.changePasswordForm);
  }
  matchFields(field1: string, field2: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const control1 = group.get(field1);
      const control2 = group.get(field2);
      if (!control1 || !control2) return null;
      const isMatching = control1.value === control2.value;
      return isMatching ? null : { fieldsDoNotMatch: true };
    };
  }
  submit() {
    if (this.isFormValid) {
      const model: IChangePassword = {
        oldPassword: this.FormValue.oldPassword,
        newPassword: this.FormValue.newPassword,
      };
      this.facade.authService
        .changePassword(this.facade.authService.getUser().userId, model)
        .subscribe((res: IAuthResponse) => {
          if (res.data) {
            this.facade.sharedService.actionSuccessfullyDone(
              'Password has been changed successfully'
            );
            this.facade.authService.logout();
            this.router.navigate(['/login']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/']);
  }
}
