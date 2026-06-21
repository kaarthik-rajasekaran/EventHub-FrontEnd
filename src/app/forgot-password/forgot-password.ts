import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Api } from '../services/api';
import { Toast } from '../services/toast';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  email = '';

  loading = false;

  constructor(
    private api: Api,
    private toast: Toast,
  ) {}

  sendResetLink() {
    if (this.loading) {
      return;
    }

    this.loading = true;

    this.api.forgotPassword(this.email).subscribe({
      next: (response: any) => {
        this.loading = false;

        this.toast.show(String(response));
      },

      error: () => {
        this.loading = false;

        this.toast.show('Failed to send reset email');
      },
    });
  }
}
