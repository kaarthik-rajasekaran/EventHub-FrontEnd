import { CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const role = localStorage.getItem('role');

  if (role === 'ADMIN') {
    return true;
  }

  alert('Admin access required');

  window.location.href = '/events';

  return false;
};
