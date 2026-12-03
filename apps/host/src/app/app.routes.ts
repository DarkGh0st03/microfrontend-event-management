import { NxWelcomeComponent } from './nx-welcome.component';
import { Route } from '@angular/router';
import { AuthGuard } from './auth.guard'; 

export const appRoutes: Route[] = [
  {
    path: 'aboutus',
    loadChildren: () => import('aboutus/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'cart',
    loadChildren: () => import('cart/Routes').then((m) => m.remoteRoutes),
    canActivate: [AuthGuard],
  },
  {
    path: 'authentication',
    loadChildren: () =>
      import('authentication/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'detail/:id',
    loadChildren: () => import('detail/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'home',
    loadChildren: () => import('home/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: '',
    loadChildren: () => import('home/Routes').then((m) => m.remoteRoutes),
  },
];
