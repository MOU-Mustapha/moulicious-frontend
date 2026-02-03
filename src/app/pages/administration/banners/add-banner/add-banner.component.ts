import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAddBannerResponse } from '../../../../core/models/bannerImageResponse';
import { FieldErrorComponent } from '../../../../shared/components/field-error/field-error.component';
import { SharedModule } from '../../../../shared/shared.module';

@Component({
  selector: 'app-add-banner',
  imports: [SharedModule, RouterModule, FieldErrorComponent],
  templateUrl: './add-banner.component.html',
  styleUrl: './add-banner.component.scss',
})
export class AddBannerComponent implements OnInit {
  @ViewChild('imageInput') imageInput: ElementRef;
  showImageError: boolean = false;
  uploadedFile: any;
  imageToPreview: any;
  currentDate: Date = new Date();
  constructor(
    public readonly facade: FacadeService,
    private readonly router: Router
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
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
    if (!this.uploadedFile && !this.imageToPreview) {
      this.showImageError = true;
      return;
    }
    const formData = new FormData();
    formData.append('image', this.uploadedFile);
    this.facade.bannersService
      .createBanner(formData)
      .subscribe((res: IAddBannerResponse) => {
        if (res.data) {
          this.facade.dialogService.showDialog(
            'Success',
            'Banner has been added successfully'
          );
          this.router.navigate(['/administration/banners']);
        }
      });
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/banners']);
  }
}
