import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  dialogVisibleSource = new BehaviorSubject<boolean>(false);
  dialogHeaderSource = new BehaviorSubject<string>('');
  dialogMessageSource = new BehaviorSubject<string>('');
  confirmVisibleSource = new BehaviorSubject<boolean>(false);
  showDialog(header: string, message: string) {
    this.dialogHeaderSource.next(header);
    this.dialogMessageSource.next(message);
    this.dialogVisibleSource.next(true);
  }
  hideDialog() {
    this.dialogVisibleSource.next(false);
  }
  showConfirm() {
    this.confirmVisibleSource.next(true);
  }
  hideConfirm() {
    this.confirmVisibleSource.next(false);
  }
}
