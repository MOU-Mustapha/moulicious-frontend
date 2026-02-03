import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { FacadeService } from '../../../core/services/facade.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-confirm-dialog',
  imports: [DialogModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent implements OnInit, OnDestroy {
  visible: boolean;
  @Input() message: string;
  @Output('onConfirm') onConfirm = new EventEmitter<any>();
  subscription: Subscription;
  constructor(private readonly facade: FacadeService) {}
  ngOnInit(): void {
    this.subscription =
      this.facade.dialogService.confirmVisibleSource.subscribe(
        (value: boolean) => {
          this.visible = value;
        }
      );
  }
  confirm() {
    this.onConfirm.emit();
    this.hideConfirm();
  }
  hideConfirm() {
    this.facade.dialogService.hideConfirm();
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
