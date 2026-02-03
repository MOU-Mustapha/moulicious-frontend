import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { SharedModule } from '../../../shared/shared.module';
import { FormManage } from '../../../core/helpers/formsManage';
import { FieldErrorComponent } from '../../../shared/components/field-error/field-error.component';
import { Router } from '@angular/router';
import { FacadeService } from '../../../core/services/facade.service';
import { IAuth } from '../../../core/models/auth';
import { IRegisterResponse } from '../../../core/models/registerResponse';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-register',
  imports: [SharedModule, FieldErrorComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent extends FormManage implements OnInit {
  registerForm: FormGroup;
  showPassword = false;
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
    this.titleService.setTitle('MOULICIOUS - Register');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.initForm();
  }
  initForm() {
    this.registerForm = this.fb.group(
      {
        name: [null, [Validators.required, Validators.maxLength(50)]],
        email: [null, [Validators.required, Validators.email]],
        password: [null, [Validators.required]],
        confirmPassword: [null, [Validators.required]],
      },
      { validators: this.matchFields('password', 'confirmPassword') }
    );
    this.setForm(this.registerForm);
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
      const model: IAuth = {
        name: this.FormValue.name,
        email: this.FormValue.email,
        password: this.FormValue.password,
      };
      this.facade.authService
        .register(model)
        .subscribe((res: IRegisterResponse) => {
          if (res.data) {
            this.facade.sharedService.actionSuccessfullyDone(
              'Account has been created successfully'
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
