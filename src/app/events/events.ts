import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';
import { UserState } from '../services/user-state';

@Component({
  selector: 'app-events',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements OnInit {
  events: any[] = [];

  filteredEvents: any[] = [];

  searchText = '';

  bookingEventId: number | null = null;

  loading = true;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private toast: Toast,
    private userState: UserState,
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents() {
    this.loading = true;

    this.api.getEvents().subscribe({
      next: (data: any) => {
        this.events = [...data];

        this.filteredEvents = [...data];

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

  refreshCredits() {
    this.api.getProfile().subscribe({
      next: (data: any) => {
        this.userState.credits.set(Number(data.credits) || 0);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  searchEvents() {
    const text = this.searchText.toLowerCase();

    this.filteredEvents = this.events.filter(
      (event) =>
        event.title.toLowerCase().includes(text) || event.venue.toLowerCase().includes(text),
    );

    this.cdr.detectChanges();
  }

  bookTicket(eventId: number) {
    if (this.bookingEventId !== null) {
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      localStorage.setItem('redirectAfterLogin', `/events/${eventId}`);

      this.router.navigate(['/login']);

      return;
    }

    this.bookingEventId = eventId;

    this.api.bookTicket(eventId, 1, token).subscribe({
      next: (response: any) => {
        this.bookingEventId = null;

        const message = String(response);

        this.toast.show(message);

        if (message.includes('Booking successful')) {
          this.loadEvents();

          this.refreshCredits();
        }
      },

      error: (err) => {
        console.log(err);

        this.bookingEventId = null;

        this.toast.show('Booking failed');
      },
    });
  }
}
