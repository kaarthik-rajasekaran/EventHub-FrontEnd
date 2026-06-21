import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Api } from '../services/api';
import { Toast } from '../services/toast';
import { Confirm } from '../services/confirm';
import { UserState } from '../services/user-state';

import { QRCodeComponent } from 'angularx-qrcode';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-my-bookings',
  imports: [CommonModule, QRCodeComponent],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css',
})
export class MyBookings implements OnInit {
  bookings: any[] = [];

  pageLoading = true;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private toast: Toast,
    private confirm: Confirm,
    private userState: UserState,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  goToEvents() {
    this.router.navigate(['/events']);
  }

  loadBookings() {
    this.pageLoading = true;

    const token = localStorage.getItem('token');

    if (!token) {
      this.pageLoading = false;

      this.toast.show('Please login');

      return;
    }

    this.api.getMyBookings(token).subscribe({
      next: (data: any) => {
        this.bookings = [...data];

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

  getQrData(booking: any): string {
    return `http://localhost:4200/ticket/${booking.bookingId}`;
  }

  async downloadPdf(booking: any) {
    const pdf = new jsPDF();

    pdf.setFontSize(22);
    pdf.text('EventHub Ticket', 20, 20);

    pdf.setFontSize(14);

    pdf.text(`Event: ${booking.eventTitle}`, 20, 50);

    pdf.text(`Venue: ${booking.venue}`, 20, 65);

    pdf.text(`Booking ID: ${booking.bookingId}`, 20, 80);

    pdf.text(`Quantity: ${booking.quantity}`, 20, 95);

    pdf.text(`Booking Date: ${booking.bookingDate}`, 20, 110);

    pdf.text('Status: VALID TICKET', 20, 125);

    const qrElement = document.getElementById(`qr-${booking.bookingId}`);

    if (qrElement) {
      const canvas = await html2canvas(qrElement);

      const imageData = canvas.toDataURL('image/png');

      pdf.addImage(imageData, 'PNG', 20, 140, 50, 50);
    }

    pdf.save(`ticket-${booking.bookingId}.pdf`);
  }

  cancelBooking(bookingId: number) {
    this.confirm.open('Cancel Booking', 'Are you sure you want to cancel this booking?', () => {
      this.api.cancelBooking(bookingId).subscribe({
        next: (response: any) => {
          this.toast.show(String(response));

          this.bookings = this.bookings.filter((booking) => booking.bookingId !== bookingId);

          this.api.getProfile().subscribe({
            next: (data: any) => {
              this.userState.credits.set(Number(data.credits) || 0);
            },
          });

          this.cdr.detectChanges();
        },

        error: (err) => {
          console.log(err);

          this.toast.show('Cancellation failed');
        },
      });
    });
  }
}
