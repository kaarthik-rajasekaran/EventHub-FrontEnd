import { Routes } from '@angular/router';

import { Home } from './home/home';

import { Login } from './login/login';
import { Register } from './register/register';
import { Events } from './events/events';
import { MyBookings } from './my-bookings/my-bookings';
import { Admin } from './admin/admin';
import { EventDetails } from './event-details/event-details';
import { Ticket } from './ticket/ticket';
import { Profile } from './profile/profile';

import { ForgotPassword } from './forgot-password/forgot-password';
import { ResetPassword } from './reset-password/reset-password';

import { NotFound } from './not-found/not-found';

import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },

  {
    path: 'login',
    component: Login,
  },

  {
    path: 'register',
    component: Register,
  },

  {
    path: 'forgot-password',
    component: ForgotPassword,
  },

  {
    path: 'reset-password',
    component: ResetPassword,
  },

  {
    path: 'events',
    component: Events,
  },

  {
    path: 'events/:id',
    component: EventDetails,
  },

  {
    path: 'ticket/:id',
    component: Ticket,
  },

  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
  },

  {
    path: 'my-bookings',
    component: MyBookings,
    canActivate: [authGuard],
  },

  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard, adminGuard],
  },

  {
    path: '**',
    component: NotFound,
  },
];
