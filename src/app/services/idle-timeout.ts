import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { Toast } from './toast';
import { UserState } from './user-state';

@Injectable({
  providedIn: 'root',
})
export class IdleTimeout {
  private timeout: any;

  private readonly IDLE_LIMIT = 10 * 60 * 1000;

  constructor(
    private router: Router,
    private toast: Toast,
    private userState: UserState,
  ) {}

  start() {
    this.resetTimer();

    ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'].forEach((event) => {
      document.addEventListener(event, () => this.resetTimer());
    });
  }

  private resetTimer() {
    clearTimeout(this.timeout);

    if (!localStorage.getItem('token')) {
      return;
    }

    this.timeout = setTimeout(() => {
      localStorage.removeItem('token');

      localStorage.removeItem('email');

      localStorage.removeItem('role');

      localStorage.removeItem('redirectAfterLogin');

      this.userState.credits.set(0);

      this.toast.show('Session expired. Please login again.');

      this.router.navigate(['/login']);
    }, this.IDLE_LIMIT);
  }
}
