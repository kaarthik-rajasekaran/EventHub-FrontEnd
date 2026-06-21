import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Api } from '../services/api';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  profile: any = null;

  loading = true;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.api.getProfile().subscribe({
      next: (data: any) => {
        this.profile = data;

        this.loading = false;

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);

        this.loading = false;

        this.cdr.detectChanges();
      },
    });
  }
}
