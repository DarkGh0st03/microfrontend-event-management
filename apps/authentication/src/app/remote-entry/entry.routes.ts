import { Route } from '@angular/router';
import { LoginComponent } from '../login/login.component';
import { SignupComponent } from '../signup/signup.component';

export const remoteRoutes: Route[] = [
  { path: '', redirectTo: 'login', pathMatch:'prefix'},
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent}
];
