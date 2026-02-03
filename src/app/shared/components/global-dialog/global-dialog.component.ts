import { Component, OnInit } from '@angular/core';
import { FacadeService } from '../../../core/services/facade.service';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-global-dialog',
  imports: [DialogModule],
  templateUrl: './global-dialog.component.html',
  styleUrl: './global-dialog.component.scss',
})
export class GlobalDialogComponent implements OnInit {
  visible: boolean = false;
  message: string;
  header: string;
  constructor(private readonly facade: FacadeService) {}
  ngOnInit(): void {
    this.facade.dialogService.dialogVisibleSource.subscribe(
      (value: boolean) => {
        this.visible = value;
      }
    );
    this.facade.dialogService.dialogHeaderSource.subscribe((value: string) => {
      this.header = value;
    });
    this.facade.dialogService.dialogMessageSource.subscribe((value: string) => {
      this.message = value;
    });
  }
  hideDialog() {
    this.facade.dialogService.hideDialog();
  }
}
