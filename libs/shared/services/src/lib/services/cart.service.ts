import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Event } from '@progetto-tirocinio/models';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'cartEvents'; // Chiave di storage
  private cartEventsSubject: BehaviorSubject<Event[]>; // Dichiarazione del BehaviorSubject
  cartEvents$: any; // Dichiarazione di cartEvents$ per essere assegnata successivamente

  constructor(private snackBar: MatSnackBar) {
    const storedCart = localStorage.getItem(this.CART_STORAGE_KEY); // Recupera il carrello dallo storage
    const initialCart = storedCart ? JSON.parse(storedCart) : []; // Inizializza il carrello dal localStorage o come array vuoto
    
    this.cartEventsSubject = new BehaviorSubject<Event[]>(initialCart); // Inizializza il BehaviorSubject
    this.cartEvents$ = this.cartEventsSubject.asObservable(); // Inizializza l'observable dopo l'inizializzazione di cartEventsSubject
  }

  // Aggiunge un evento al carrello
  addToCart(event: Event): void {
    const currentCart = this.cartEventsSubject.value;
    const alreadyInCart = currentCart.some(e => e.id === event.id);

    if (!alreadyInCart) {
      const updatedCart = [...currentCart, event];
      this.cartEventsSubject.next(updatedCart);
      this.saveCartToStorage(updatedCart); // Salva il carrello nel localStorage
      this.snackBar.open('Evento aggiunto al carrello!', 'OK', {
        duration: 3000
      });
    } else {
      this.snackBar.open('Questo evento è già nel carrello', 'OK', {
        duration: 3000
      });
    }
  }

  // Rimuove un evento dal carrello
  removeFromCart(event: Event): void {
    const updatedCart = this.cartEventsSubject.value.filter(e => e.id !== event.id);
    this.cartEventsSubject.next(updatedCart);
    this.saveCartToStorage(updatedCart); // Aggiorna lo storage
  }

  // Svuota il carrello
  clearCart(): void {
    this.cartEventsSubject.next([]);
    this.saveCartToStorage([]); // Svuota il localStorage
  }

  // Metodo per salvare il carrello nel localStorage
  private saveCartToStorage(cart: Event[]): void {
    localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(cart));
  }
}
