import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';

@Component({
  selector: 'app-reset-password',
  imports: [FormsModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  password = '';

  loading = false;

  token = '';

  constructor(
    private route: ActivatedRoute,
    private api: Api,
    private toast: Toast,
    private router: Router,
  ) {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
  }

  resetPassword() {
    if (this.loading) {
      return;
    }

    this.loading = true;

    this.api.resetPassword(this.token, this.password).subscribe({
      next: (response: any) => {
        this.loading = false;

        this.toast.show(String(response));

        if (String(response).includes('successful')) {
          this.router.navigate(['/login']);
        }
      },

      error: () => {
        this.loading = false;

        this.toast.show('Password reset failed');
      },
    });
  }
}
