import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(`${this.baseUrl}/api/auth/login`, data, {
      responseType: 'text',
    });
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/api/auth/register`, data, {
      responseType: 'text',
    });
  }

  forgotPassword(email: string) {
    return this.http.post(
      `${this.baseUrl}/api/auth/forgot-password`,
      { email },
      { responseType: 'text' },
    );
  }

  resetPassword(token: string, password: string) {
    return this.http.post(
      `${this.baseUrl}/api/auth/reset-password`,
      {
        token,
        password,
      },
      {
        responseType: 'text',
      },
    );
  }

  getEvents() {
    return this.http.get(`${this.baseUrl}/api/events`);
  }

  getEventById(id: number) {
    return this.http.get(`${this.baseUrl}/api/events/${id}`);
  }

  getAdminStats() {
    return this.http.get(`${this.baseUrl}/api/admin/stats`);
  }

  getAllUsers() {
    const token = localStorage.getItem('token');

    return this.http.get(`${this.baseUrl}/api/admin/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  updateUserCredits(userId: number, credits: number) {
    const token = localStorage.getItem('token');

    return this.http.put(
      `${this.baseUrl}/api/admin/users/${userId}/credits`,
      {
        credits,
      },
      {
        responseType: 'text',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  }

  getBookingById(id: number) {
    return this.http.get(`${this.baseUrl}/api/bookings/${id}`);
  }

  getProfile() {
    const token = localStorage.getItem('token');

    return this.http.get(`${this.baseUrl}/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  createEvent(event: any) {
    const token = localStorage.getItem('token');

    return this.http.post(`${this.baseUrl}/api/events`, event, {
      responseType: 'text',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  updateEvent(id: number, event: any) {
    const token = localStorage.getItem('token');

    return this.http.put(`${this.baseUrl}/api/events/${id}`, event, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  deleteEvent(id: number) {
    const token = localStorage.getItem('token');

    return this.http.delete(`${this.baseUrl}/api/events/${id}`, {
      responseType: 'text',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  bookTicket(eventId: number, quantity: number, token: string) {
    return this.http.post(
      `${this.baseUrl}/api/bookings`,
      {
        eventId,
        quantity,
      },
      {
        responseType: 'text',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  }

  getMyBookings(token: string) {
    return this.http.get(`${this.baseUrl}/api/bookings/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  cancelBooking(bookingId: number) {
    const token = localStorage.getItem('token');

    return this.http.delete(`${this.baseUrl}/api/bookings/${bookingId}`, {
      responseType: 'text',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
