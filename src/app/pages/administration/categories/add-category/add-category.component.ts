import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAddCategoryResponse } from '../../../../core/models/categoryResponse';

@Component({
  selector: 'app-add-category',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss',
})
export class AddCategoryComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  categoryForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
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
    this.categoryForm = this.fb.group({
      name: [null, [Validators.required, Validators.maxLength(50)]],
    });
    this.setForm(this.categoryForm);
  }
  onChangeInput(event: any) {
    this.showImageError = false;
    this.uploadedFile = null;
    this.imageToPreview = null;
    this.uploadedFile = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imageToPreview = reader.result;
    };
    reader.readAsDataURL(this.uploadedFile);
    this.imageInput.nativeElement.value = '';
  }
  removeImage() {
    this.uploadedFile = null;
    this.imageToPreview = null;
    this.imageInput.nativeElement.value = '';
  }
  submit() {
    if (
      (!this.isFormValid && !this.uploadedFile && !this.imageToPreview) ||
      (!this.uploadedFile && !this.imageToPreview)
    ) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    formData.append('name', this.FormValue.name);
    formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.categoriesService
        .createCategory(formData)
        .subscribe((res: IAddCategoryResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Category has been added successfully'
            );
            this.router.navigate(['/administration/categories']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/categories']);
  }
}
