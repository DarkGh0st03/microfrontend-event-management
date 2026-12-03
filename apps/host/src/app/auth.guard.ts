import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar'; 
import { UsersService } from '@progetto-tirocinio/services';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private userService: UsersService,
    private router: Router,
    private snackBar: MatSnackBar // Iniettiamo MatSnackBar
  ) {}

  canActivate(): boolean {
    if (this.userService.isLoggedIn()) {
      return true; // L'utente è loggato, permetti l'accesso
    } else {
      this.snackBar.open('Devi essere loggato per accedere al carrello.', 'Chiudi', {
        duration: 3000, // Il messaggio sarà visibile per 3 secondi
      });
      this.router.navigate(['/authentication']); // Reindirizza alla pagina di login
      return false; // Impedisci l'accesso
    }
  }
}
