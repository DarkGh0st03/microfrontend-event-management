import { CartService } from '@progetto-tirocinio/services';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Event } from '@progetto-tirocinio/models';
import {MatIconModule} from '@angular/material/icon';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import {MatDialogModule} from '@angular/material/dialog';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, NgFor, MatIconModule, MatDialogModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})

export class CartComponent implements OnInit {
  cartEvents$: Observable<Event[]>;  // Observable che sarà popolato con gli eventi

  @ViewChild('confirmationDialog') confirmationDialog!: TemplateRef<any>;

  constructor(private cartService: CartService, private dialog: MatDialog) {
    // Sottoscrivi il BehaviorSubject del carrello per ricevere aggiornamenti in tempo reale
    this.cartEvents$ = this.cartService.cartEvents$;
  }

  ngOnInit(): void {
    // Sottoscrivi il BehaviorSubject del carrello per ricevere aggiornamenti in tempo reale
    this.cartEvents$ = this.cartService.cartEvents$;
  }

  // Metodo per rimuovere un evento dal carrello
  removeFromCart(event: Event): void {
    this.cartService.removeFromCart(event);
  }

  // Metodo per svuotare il carrello
  clearCart(): void {
    this.cartService.clearCart();
  }

  getTotal(): number {
    let total = 0;
    this.cartEvents$.subscribe(events => {
      if (events && events.length > 0) { 
        total = events.reduce((acc, event) => acc + event.price, 0);
      }
    });
    return total;
  }

  openDialog() {
    this.dialog.open(this.confirmationDialog);
  }

  // Conferma prenotazione e svuota carrello
  confirmBooking() {
    this.dialog.closeAll(); // Chiude il dialog
    this.clearCart(); // Svuota il carrello
  }


  
}