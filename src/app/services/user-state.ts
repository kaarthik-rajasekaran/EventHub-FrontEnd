import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserState {
  credits = signal(0);
}
