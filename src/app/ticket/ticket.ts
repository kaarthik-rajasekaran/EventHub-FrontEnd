import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { Api } from '../services/api';

@Component({
  selector: 'app-ticket',
  imports: [CommonModule],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket implements OnInit {
  booking: any = null;

  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private api: Api,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.api.getBookingById(id).subscribe({
      next: (data: any) => {
        console.log('Ticket API Response:', data);

        if (data && typeof data === 'object' && data.bookingId) {
          this.booking = { ...data };

          this.cdr.detectChanges();
        } else {
          this.errorMessage = 'Booking details could not be loaded.';

          this.cdr.detectChanges();
        }
      },

      error: (err) => {
        console.log(err);

        this.errorMessage = 'Failed to load ticket.';

        this.cdr.detectChanges();
      },
    });
  }
}
