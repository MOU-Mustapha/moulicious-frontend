import { Component, OnInit } from '@angular/core';
import { FormManage } from '../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../core/services/facade.service';
import { IAuthResponse } from '../../../core/models/authResponse';
import { FieldErrorComponent } from '../../../shared/components/field-error/field-error.component';
import { SharedModule } from '../../../shared/shared.module';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  imports: [SharedModule, FieldErrorComponent, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent extends FormManage implements OnInit {
  loginForm: FormGroup;
  showPassword = false;
  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly facade: FacadeService,
    private readonly titleService: Title
  ) {
    super();
  }
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Login');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.initForm();
  }
  initForm() {
    this.loginForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
      password: [null, [Validators.required]],
    });
    this.setForm(this.loginForm);
  }
  submit() {
    if (this.isFormValid) {
      this.facade.authService
        .login(this.FormValue)
        .subscribe((res: IAuthResponse) => {
          if (res.data) {
            this.facade.authService.setUser(res.data);
            this.router.navigate(['/']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/']);
  }
}
