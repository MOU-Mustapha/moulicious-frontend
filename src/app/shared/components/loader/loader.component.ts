import { Component, OnInit } from '@angular/core';
import { FacadeService } from '../../../core/services/facade.service';
import { delay } from 'rxjs';

@Component({
  selector: 'app-loader',
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent implements OnInit {
  loading = false;
  constructor(private readonly facade: FacadeService) {}
  ngOnInit(): void {
    this.listenToLoading();
  }
  listenToLoading(): void {
    this.facade.loaderService.loadingSub.pipe(delay(0)).subscribe((loading) => {
      this.loading = loading;
    });
  }
}
