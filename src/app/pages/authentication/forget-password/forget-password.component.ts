import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { FormManage } from '../../../core/helpers/formsManage';
import { FieldErrorComponent } from '../../../shared/components/field-error/field-error.component';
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
import { IRegisterResponse } from '../../../core/models/registerResponse';
import { Title } from '@angular/platform-browser';
import { InputOtpModule } from 'primeng/inputotp';

@Component({
  selector: 'app-forget-password',
  imports: [SharedModule, FieldErrorComponent, InputOtpModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss',
})
export class ForgetPasswordComponent extends FormManage implements OnInit {
  confirmEmailForm: FormGroup;
  otpForm: FormGroup;
  forgetPasswordForm: FormGroup;
  showNewPassword = false;
  showConfirmPassword = false;
  showConfirmEmailForm = true;
  showOtpForm = false;
  showOtpError = false;
  showForgetPasswordForm = false;
  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly facade: FacadeService,
    private readonly titleService: Title
  ) {
    super();
  }
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Forget Password');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.initConfirmEmailForm();
    this.initOtpForm();
    this.initForgetPasswordForm();
  }
  initConfirmEmailForm() {
    this.confirmEmailForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    });
    this.setSecondForm(this.confirmEmailForm);
  }
  initOtpForm() {
    this.otpForm = this.fb.group({
      email: [null, [Validators.required]],
      otp: [null, [Validators.required]],
    });
  }
  initForgetPasswordForm() {
    this.forgetPasswordForm = this.fb.group(
      {
        email: [null, [Validators.required]],
        newPassword: [null, [Validators.required]],
        confirmPassword: [null, [Validators.required]],
      },
      { validators: this.matchFields('newPassword', 'confirmPassword') }
    );
    this.setForm(this.forgetPasswordForm);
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
  submitConfirmEmail() {
    if (this.isSecondFormValid) {
      this.facade.authService
        .ConfirmEmail(this.secondFormValue)
        .subscribe((res: IRegisterResponse) => {
          if (res.data) {
            this.showForgetPasswordForm = false;
            this.showConfirmEmailForm = false;
            this.otpForm.controls['email'].setValue(
              this.confirmEmailForm.value.email
            );
            this.showOtpForm = true;
          }
        });
    }
  }
  onOtpChange() {
    this.showOtpError = false;
  }
  submitOtp() {
    if (!this.otpForm.value.otp || this.otpForm.value.otp.length != 4) {
      this.showOtpError = true;
      return;
    }
    if (!this.showOtpError) {
      this.showOtpError = false;
      this.facade.authService
        .validateOtp(this.otpForm.value)
        .subscribe((res: IRegisterResponse) => {
          if (res.data) {
            this.showConfirmEmailForm = false;
            this.showOtpForm = false;
            this.showForgetPasswordForm = true;
            this.forgetPasswordForm.controls['email'].setValue(
              this.otpForm.value.email
            );
          }
        });
    }
  }
  submitForgetPassword() {
    if (this.isFormValid) {
      this.facade.authService
        .forgetPassword(this.FormValue)
        .subscribe((res: IRegisterResponse) => {
          if (res.data) {
            this.facade.sharedService.actionSuccessfullyDone(
              'Password has been changed successfully'
            );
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
