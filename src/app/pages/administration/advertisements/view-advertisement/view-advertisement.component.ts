import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ICategory } from '../../../../core/models/category';
import {
  IAdvertisementComment,
  IAdvertisementDetails,
} from '../../../../core/models/advertisement';
import { FacadeService } from '../../../../core/services/facade.service';
import { IAdvertisementDetailsResponse } from '../../../../core/models/advertisementResponse';
import { ICategoryResponse } from '../../../../core/models/categoryResponse';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-advertisement',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-advertisement.component.html',
  styleUrl: './view-advertisement.component.scss',
})
export class ViewAdvertisementComponent implements OnInit, OnDestroy {
  advertisementForm: FormGroup;
  categories: ICategory[];
  advertisementId: number;
  advertisementDetails: IAdvertisementDetails;
  statusEnum = Status;
  previousComments: IAdvertisementComment[];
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
    this.getAllCategories();
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.advertisementId = +qParams.get('advertisementId')!;
      this.formInit();
      this.getAdvertisementDetails();
    });
  }
  formInit() {
    this.advertisementForm = this.fb.group({
      description: [null],
      categoryId: [null],
    });
    this.advertisementForm.disable();
  }
  getAllCategories() {
    this.facade.sharedService
      .getAllCategories()
      .subscribe((res: ICategoryResponse) => {
        this.categories = res.data;
      });
  }
  getAdvertisementDetails() {
    this.facade.advertisementService
      .getAdvertisementById(this.advertisementId)
      .subscribe({
        next: (res: IAdvertisementDetailsResponse) => {
          this.advertisementDetails = res.data;
          this.advertisementForm.controls['description'].setValue(
            res.data.description
          );
          this.advertisementForm.controls['categoryId'].setValue(
            res.data.categoryId
          );
        },
        error: () => {
          this.router.navigate(['/administration/advertisements']);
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
    this.router.navigate(['/administration/advertisements']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
