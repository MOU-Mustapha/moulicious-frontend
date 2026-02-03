import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import {
  ICategoryComment,
  ICategoryDetails,
} from '../../../../core/models/category';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FacadeService } from '../../../../core/services/facade.service';
import { ICategoryDetailsResponse } from '../../../../core/models/categoryResponse';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-category',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-category.component.html',
  styleUrl: './view-category.component.scss',
})
export class ViewCategoryComponent implements OnInit, OnDestroy {
  categoryId: number;
  categoryDetails: ICategoryDetails;
  categoryForm: FormGroup;
  statusEnum = Status;
  previousComments: ICategoryComment[];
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
      this.categoryId = +qParams.get('categoryId')!;
      this.formInit();
      this.getCategoryDetails();
    });
  }
  formInit() {
    this.categoryForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  getCategoryDetails() {
    this.facade.categoriesService
      .getCategoryByIdAdmin(this.categoryId)
      .subscribe({
        next: (res: ICategoryDetailsResponse) => {
          this.categoryDetails = res.data;
          this.categoryForm.controls['name'].setValue(res.data.name);
        },
        error: () => {
          this.router.navigate(['/administration/categories']);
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
    this.router.navigate(['/administration/categories']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
