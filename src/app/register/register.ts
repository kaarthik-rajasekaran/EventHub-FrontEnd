import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name = '';

  email = '';

  password = '';

  loading = false;

  constructor(
    private api: Api,
    private router: Router,
    private toast: Toast,
  ) {}

  register() {
    if (this.loading) {
      return;
    }

    this.loading = true;

    const data = {
      name: this.name,

      email: this.email,

      password: this.password,
    };

    this.api.register(data).subscribe({
      next: (response) => {
        this.loading = false;

        if (response === 'Email already exists') {
          this.toast.show('Email already exists');

          return;
        }

        this.toast.show('Registration successful');

        this.router.navigate(['/login']);
      },

      error: (err) => {
        console.log(err);

        this.loading = false;

        this.toast.show('Registration failed');
      },
    });
  }
}
