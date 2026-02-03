import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharedModule } from '../../../../shared/shared.module';
import {
  IBannerComment,
  IBannerDetails,
} from '../../../../core/models/bannerImage';
import { FacadeService } from '../../../../core/services/facade.service';
import { IBannerDetailsResponse } from '../../../../core/models/bannerImageResponse';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Status } from '../../../../core/models/status';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-banner',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-banner.component.html',
  styleUrl: './view-banner.component.scss',
})
export class ViewBannerComponent implements OnInit, OnDestroy {
  bannerDetails: IBannerDetails;
  bannerId: number;
  statusEnum = Status;
  previousComments: IBannerComment[];
  headerToReview: string;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.bannerId = +qParams.get('bannerId')!;
      this.getBannerDetails();
    });
  }
  getBannerDetails() {
    this.facade.bannersService.getBannerById(this.bannerId).subscribe({
      next: (res: IBannerDetailsResponse) => {
        this.bannerDetails = res.data;
      },
      error: () => {
        this.router.navigate(['/administration/banners']);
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
    this.router.navigate(['/administration/banners']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
