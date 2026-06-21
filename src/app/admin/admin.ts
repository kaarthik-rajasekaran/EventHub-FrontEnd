import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Api } from '../services/api';
import { Toast } from '../services/toast';
import { Confirm } from '../services/confirm';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  title = '';
  description = '';
  venue = '';
  eventDate = '';

  capacity: number | null = null;

  availableTickets: number | null = null;

  price: number | null = null;

  imageUrl = '';

  uploadingImage = false;

  events: any[] = [];

  users: any[] = [];

  loading = true;

  private loadedSections = 0;

  stats = {
    users: 0,
    events: 0,
    bookings: 0,
    ticketsSold: 0,
    mostPopularEvent: '',
  };

  editingId: number | null = null;

  creating = false;

  updating = false;

  deleting = false;

  constructor(
    private api: Api,
    private cdr: ChangeDetectorRef,
    private toast: Toast,
    private confirm: Confirm,
  ) {}

  ngOnInit(): void {
    this.loadEvents();
    this.loadStats();
    this.loadUsers();
  }

  checkLoadingComplete() {
    this.loadedSections++;

    if (this.loadedSections >= 3) {
      this.loading = false;

      this.cdr.detectChanges();
    }
  }

  loadUsers() {
    this.api.getAllUsers().subscribe({
      next: (data: any) => {
        this.users = [...data];

        this.checkLoadingComplete();

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);

        this.checkLoadingComplete();
      },
    });
  }

  updateCredits(user: any) {
    this.api.updateUserCredits(user.id, user.credits).subscribe({
      next: () => {
        this.toast.show('Credits updated');
      },

      error: (err) => {
        console.log(err);

        this.toast.show('Failed to update credits');
      },
    });
  }

  async onImageSelected(event: any) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    this.uploadingImage = true;

    const formData = new FormData();

    formData.append('file', file);
    formData.append('upload_preset', 'EventHub');

    try {
      const response = await fetch('https://api.cloudinary.com/v1_1/demcdlvbr/image/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      this.imageUrl = data.secure_url;

      this.toast.show('Image uploaded');

      this.cdr.detectChanges();
    } catch (error) {
      console.log(error);

      this.toast.show('Image upload failed');
    }

    this.uploadingImage = false;
  }

  loadStats() {
    this.api.getAdminStats().subscribe({
      next: (data: any) => {
        this.stats = data;

        this.checkLoadingComplete();

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);

        this.checkLoadingComplete();
      },
    });
  }

  loadEvents() {
    this.api.getEvents().subscribe({
      next: (data: any) => {
        this.events = [...data];

        this.checkLoadingComplete();

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.log(err);

        this.checkLoadingComplete();
      },
    });
  }

  createEvent() {
    if (this.creating) {
      return;
    }

    this.creating = true;

    const event = {
      title: this.title,
      description: this.description,
      venue: this.venue,
      eventDate: this.eventDate,
      capacity: this.capacity,
      availableTickets: this.capacity,
      price: this.price,
      imageUrl: this.imageUrl,
    };

    this.api.createEvent(event).subscribe({
      next: () => {
        this.creating = false;

        this.toast.show('Event created');

        this.clearForm();

        this.loadEvents();
        this.loadStats();
      },

      error: (err) => {
        console.log(err);

        this.creating = false;

        this.toast.show('Failed to create event');
      },
    });
  }

  editEvent(event: any) {
    this.editingId = event.id;

    this.title = event.title;
    this.description = event.description;
    this.venue = event.venue;
    this.eventDate = event.eventDate;

    this.capacity = event.capacity;
    this.availableTickets = event.availableTickets;

    this.price = event.price;

    this.imageUrl = event.imageUrl || '';

    setTimeout(() => {
      const form = document.getElementById('manage-events-form');

      if (form) {
        const y = form.getBoundingClientRect().top + window.pageYOffset - 120;

        window.scrollTo({
          top: y,
          behavior: 'smooth',
        });
      }
    });
  }

  updateEvent() {
    if (this.editingId === null || this.updating) {
      return;
    }

    this.updating = true;

    const updatedEvent = {
      title: this.title,
      description: this.description,
      venue: this.venue,
      eventDate: this.eventDate,
      capacity: this.capacity,
      availableTickets: this.availableTickets,
      price: this.price,
      imageUrl: this.imageUrl,
    };

    const currentId = this.editingId;

    this.api.updateEvent(currentId, updatedEvent).subscribe({
      next: () => {
        this.updating = false;

        this.loadEvents();

        this.clearForm();

        this.loadStats();

        this.toast.show('Event updated');
      },

      error: (err) => {
        console.log(err);

        this.updating = false;

        this.toast.show('Update failed');
      },
    });
  }

  cancelEdit() {
    this.clearForm();
  }

  clearForm() {
    this.editingId = null;

    this.title = '';
    this.description = '';
    this.venue = '';
    this.eventDate = '';

    this.capacity = null;
    this.availableTickets = null;
    this.price = null;

    this.imageUrl = '';
  }

  deleteEvent(id: number) {
    this.confirm.open('Delete Event', 'Are you sure you want to delete this event?', () => {
      if (this.deleting) {
        return;
      }

      this.deleting = true;

      this.api.deleteEvent(id).subscribe({
        next: () => {
          this.deleting = false;

          this.events = this.events.filter((event) => event.id !== id);

          this.loadStats();

          this.cdr.detectChanges();

          this.toast.show('Event deleted');
        },

        error: (err) => {
          console.log(err);

          this.deleting = false;

          this.toast.show('Delete failed');
        },
      });
    });
  }
}
