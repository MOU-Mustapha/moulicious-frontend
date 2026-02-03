import { AfterViewInit, ChangeDetectorRef, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GlobalDialogComponent } from './shared/components/global-dialog/global-dialog.component';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { fadeAnimation } from './shared/animations/fade';
import AOS from 'aos';

@Component({
  selector: 'app-root',
  imports: [RouterModule, GlobalDialogComponent, LoaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [fadeAnimation],
})
export class AppComponent implements AfterViewInit {
  constructor(private readonly cdr: ChangeDetectorRef) {}
  onActivate() {
    this.cdr.detectChanges();
  }
  ngAfterViewInit(): void {
    AOS.init();
  }
}
