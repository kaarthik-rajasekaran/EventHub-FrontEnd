import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Api } from '../services/api';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  stats = {
    users: 0,
    events: 0,
    bookings: 0,
    ticketsSold: 0,
  };

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this.api.getAdminStats().subscribe({
      next: (data: any) => {
        this.stats = data;
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  get isLoggedIn(): boolean {
    return localStorage.getItem('token') !== null;
  }
}
