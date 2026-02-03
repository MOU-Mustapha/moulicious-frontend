import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {
  NgbCarousel,
  NgbCarouselModule,
  NgbSlideEvent,
  NgbSlideEventSource,
} from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from '../../shared/shared.module';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { MatCardModule } from '@angular/material/card';
import { FacadeService } from '../../core/services/facade.service';
import { Subscription } from 'rxjs';
import { ICategory } from '../../core/models/category';
import { IBannerImage } from '../../core/models/bannerImage';
import { IBannerImageResponse } from '../../core/models/bannerImageResponse';
import { RouterModule } from '@angular/router';
import { IAdvertisement } from '../../core/models/advertisement';
import { IAdvertisementResponse } from '../../core/models/advertisementResponse';
import { IBrand } from '../../core/models/brand';
import { IBrandResponse } from '../../core/models/brandResponse';
import { Title } from '@angular/platform-browser';
import { IProduct } from '../../core/models/product';
import { IProductsFilterOptions } from '../../core/models/productsFilterOptions';
import { IProductResponse } from '../../core/models/productResponse';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  imports: [
    SharedModule,
    NgbCarouselModule,
    CarouselModule,
    MatCardModule,
    RouterModule,
    ProductCardComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('carousel', { static: true }) carousel: NgbCarousel;
  categories: ICategory[];
  bannerImages: IBannerImage[];
  pauseOnHover = true;
  pauseOnFocus = true;
  paused = false;
  unpauseOnArrow = false;
  pauseOnIndicator = false;
  customOptions: OwlOptions;
  subscription: Subscription;
  advertisements: IAdvertisement[];
  brands: IBrand[];
  productsParams: IProductsFilterOptions;
  products: IProduct[];
  constructor(
    private readonly facade: FacadeService,
    private readonly titleService: Title
  ) {}
  ngOnInit(): void {
    this.titleService.setTitle('MOULICIOUS - Home');
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.facade.sharedService.categories.subscribe(
      (categories: ICategory[]) => {
        if (categories) this.categories = categories;
      }
    );
    this.productsParams = {
      pageNumber: 1,
      pageSize: 6,
    };
    this.getAllBannerImages();
    this.getAllAds();
    this.getAllBrands();
    this.getNewestProducts();
    this.customOptions = {
      loop: true,
      margin: 20,
      mouseDrag: false,
      touchDrag: false,
      pullDrag: false,
      dots: false,
      navSpeed: 1000,
      responsive: {
        0: {
          items: 1,
        },
        400: {
          items: 2,
        },
        740: {
          items: 4,
        },
        940: {
          items: 5,
        },
      },
      nav: false,
      autoplay: true,
      autoplaySpeed: 1000,
    };
  }
  togglePaused() {
    if (this.paused) {
      this.carousel.cycle();
    } else {
      this.carousel.pause();
    }
    this.paused = !this.paused;
  }
  onSlide(slideEvent: NgbSlideEvent) {
    if (
      this.unpauseOnArrow &&
      slideEvent.paused &&
      (slideEvent.source === NgbSlideEventSource.ARROW_LEFT ||
        slideEvent.source === NgbSlideEventSource.ARROW_RIGHT)
    ) {
      this.togglePaused();
    }
    if (
      this.pauseOnIndicator &&
      !slideEvent.paused &&
      slideEvent.source === NgbSlideEventSource.INDICATOR
    ) {
      this.togglePaused();
    }
  }
  getAllBannerImages() {
    this.facade.homeService
      .getBannerImages()
      .subscribe((res: IBannerImageResponse) => {
        this.bannerImages = res.data;
      });
  }
  getAllAds() {
    this.facade.homeService
      .getAds()
      .subscribe((res: IAdvertisementResponse) => {
        this.advertisements = res.data;
      });
  }
  getAllBrands() {
    this.facade.sharedService
      .getAllBrands()
      .subscribe((res: IBrandResponse) => {
        this.brands = res.data;
      });
  }
  getNewestProducts() {
    this.facade.productsService
      .getAllProducts(this.productsParams)
      .subscribe((res: IProductResponse) => {
        this.products = res.data.data;
      });
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
