import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';
import { UserState } from '../services/user-state';

@Component({
  selector: 'app-event-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails implements OnInit {
  event: any = null;

  loading = false;

  pageLoading = true;

  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private api: Api,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private toast: Toast,
    private userState: UserState,
  ) {}

  ngOnInit(): void {
    this.loadEvent();
  }

  loadEvent() {
    this.pageLoading = true;

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getEventById(id).subscribe({
      next: (data: any) => {
        this.event = data;

        this.pageLoading = false;

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);

        this.pageLoading = false;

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

  bookTicket() {
    if (this.loading) {
      return;
    }

    if (this.quantity < 1 || this.quantity > this.event.availableTickets) {
      this.toast.show('Invalid ticket quantity');

      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      localStorage.setItem('redirectAfterLogin', `/events/${this.event.id}`);

      this.router.navigate(['/login']);

      return;
    }

    this.loading = true;

    this.api.bookTicket(this.event.id, this.quantity, token).subscribe({
      next: (response: any) => {
        this.loading = false;

        const message = String(response);

        this.toast.show(message);

        if (message.includes('Booking successful')) {
          this.loadEvent();

          this.refreshCredits();
        }
      },

      error: (err) => {
        console.log(err);

        this.loading = false;

        this.toast.show('Booking failed');
      },
    });
  }
}
