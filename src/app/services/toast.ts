import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Toast {
  message = signal('');

  visible = signal(false);

  closing = signal(false);

  private timer: any;

  show(message: string) {
    this.message.set(message);

    this.visible.set(true);

    this.closing.set(false);

    if (this.timer) {
      clearTimeout(this.timer);
    }

    this.timer = setTimeout(() => {
      this.closing.set(true);

      setTimeout(() => {
        this.visible.set(false);

        this.closing.set(false);
      }, 400);
    }, 3000);
  }
}
