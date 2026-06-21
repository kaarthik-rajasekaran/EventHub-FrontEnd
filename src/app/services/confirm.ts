import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Confirm {
  visible = signal(false);

  title = signal('');

  message = signal('');

  onConfirm: (() => void) | null = null;

  open(title: string, message: string, onConfirm: () => void) {
    this.title.set(title);

    this.message.set(message);

    this.onConfirm = onConfirm;

    this.visible.set(true);
  }

  confirm() {
    if (this.onConfirm) {
      this.onConfirm();
    }

    this.close();
  }

  close() {
    this.visible.set(false);

    this.onConfirm = null;
  }
}
