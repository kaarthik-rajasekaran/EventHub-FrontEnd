import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const token = localStorage.getItem('token');

  if (token) {
    return true;
  }

  alert('Please login first');

  window.location.href = '/login';

  return false;
};
