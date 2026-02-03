import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormManage } from '../../../../core/helpers/formsManage';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAddAdvertisementResponse } from '../../../../core/models/advertisementResponse';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { SharedModule } from '../../../../shared/shared.module';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import { ICategory } from '../../../../core/models/category';

@Component({
  selector: 'app-add-advertisement',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-advertisement.component.html',
  styleUrl: './add-advertisement.component.scss',
})
export class AddAdvertisementComponent extends FormManage implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  advertisementForm: FormGroup;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  currentDate: Date = new Date();
  categories: ICategory[];
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {
    super();
  }
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.getAllCategories();
    this.formInit();
  }
  formInit() {
    this.advertisementForm = this.fb.group({
      description: [null, [Validators.required, Validators.maxLength(50)]],
      categoryId: [null, [Validators.required]],
    });
    this.setForm(this.advertisementForm);
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
      });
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
    formData.append('description', this.FormValue.description);
    formData.append('categoryId', this.FormValue.categoryId);
    formData.append('image', this.uploadedFile);
    if (this.isFormValid) {
      this.facade.advertisementService
        .createAdvertisement(formData)
        .subscribe((res: IAddAdvertisementResponse) => {
          if (res.data) {
            this.facade.dialogService.showDialog(
              'Success',
              'Advertisement has been added successfully'
            );
            this.router.navigate(['/administration/advertisements']);
          }
        });
    }
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/advertisements']);
  }
}
