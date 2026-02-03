import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../shared/shared.module';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IBrandComment, IBrandDetails } from '../../../../core/models/brand';
import { FacadeService } from '../../../../core/services/facade.service';
import { IBrandDetailsResponse } from '../../../../core/models/brandResponse';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-brand',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-brand.component.html',
  styleUrl: './view-brand.component.scss',
})
export class ViewBrandComponent implements OnInit, OnDestroy {
  brandId: number;
  brandDetails: IBrandDetails;
  brandForm: FormGroup;
  statusEnum = Status;
  previousComments: IBrandComment[];
  headerToReview: string;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.brandId = +qParams.get('brandId')!;
      this.formInit();
      this.getBrandDetails();
    });
  }
  formInit() {
    this.brandForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  getBrandDetails() {
    this.facade.brandsService.getBrandByIdAdmin(this.brandId).subscribe({
      next: (res: IBrandDetailsResponse) => {
        this.brandDetails = res.data;
        this.brandForm.controls['name'].setValue(res.data.name);
      },
      error: () => {
        this.router.navigate(['/administration/brands']);
      },
    });
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/brands']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
