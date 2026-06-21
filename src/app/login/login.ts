import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';
import { UserState } from '../services/user-state';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  loading = false;

  constructor(
    private api: Api,
    private router: Router,
    private toast: Toast,
    private userState: UserState,
  ) {}

  login() {
    if (this.loading) {
      return;
    }

    this.loading = true;

    const data = {
      email: this.email,
      password: this.password,
    };

    this.api.login(data).subscribe({
      next: (token) => {
        localStorage.setItem('token', token);

        localStorage.setItem('email', this.email);

        const payload = JSON.parse(atob(token.split('.')[1]));

        localStorage.setItem('role', payload.role);

        this.api.getProfile().subscribe({
          next: (profile: any) => {
            this.userState.credits.set(Number(profile.credits) || 0);

            this.toast.show('Login successful');

            const redirectUrl = localStorage.getItem('redirectAfterLogin');

            localStorage.removeItem('redirectAfterLogin');

            this.loading = false;

            if (redirectUrl) {
              this.router.navigateByUrl(redirectUrl);
            } else {
              this.router.navigate(['/events']);
            }
          },

          error: () => {
            this.loading = false;

            this.toast.show('Login successful');

            this.router.navigate(['/events']);
          },
        });
      },

      error: () => {
        this.loading = false;

        this.toast.show('Invalid email or password');
      },
    });
  }
}
