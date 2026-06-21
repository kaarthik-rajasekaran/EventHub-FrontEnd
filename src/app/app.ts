import { Component, signal, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink } from '@angular/router';

import { Toast } from './services/toast';
import { IdleTimeout } from './services/idle-timeout';
import { Api } from './services/api';
import { UserState } from './services/user-state';

import { ConfirmModal } from './confirm-modal/confirm-modal';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, ConfirmModal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('eventhub-frontend');

  constructor(
    private router: Router,
    public toast: Toast,
    private idleTimeout: IdleTimeout,
    private api: Api,
    private cdr: ChangeDetectorRef,
    public userState: UserState,
  ) {
    this.idleTimeout.start();
  }

  ngOnInit(): void {
    this.loadCredits();
  }

  loadCredits() {
    if (!this.isLoggedIn) {
      return;
    }

    this.api.getProfile().subscribe({
      next: (data: any) => {
        this.userState.credits.set(Number(data.credits) || 0);

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  get isLoggedIn(): boolean {
    return localStorage.getItem('token') !== null;
  }

  get email(): string {
    return localStorage.getItem('email') || '';
  }

  get isAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN';
  }

  logout() {
    localStorage.removeItem('token');

    localStorage.removeItem('email');

    localStorage.removeItem('role');

    localStorage.removeItem('redirectAfterLogin');

    this.userState.credits.set(0);

    this.toast.show('Logged out successfully');

    this.router.navigate(['/']);
  }
}
