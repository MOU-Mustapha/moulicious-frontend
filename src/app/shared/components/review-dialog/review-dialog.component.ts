import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { DialogModule } from 'primeng/dialog';
import { FacadeService } from '../../../core/services/facade.service';

@Component({
  selector: 'app-review-dialog',
  imports: [SharedModule, DialogModule],
  templateUrl: './review-dialog.component.html',
  styleUrl: './review-dialog.component.scss',
})
export class ReviewDialogComponent {
  @Input('showCommentSection') showCommentSection: boolean;
  @Input('header') header: string;
  @Input('data') data: any;
  @Input('previousComments') previousComments: any[];
  @Output('onComment') onComment = new EventEmitter<string>();
  constructor(public readonly facade: FacadeService) {}
  submitComment() {
    this.onComment.emit(this.data);
    this.facade.sharedService.showReviewDialog = false;
  }
}
