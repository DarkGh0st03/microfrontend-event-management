import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Event } from '@progetto-tirocinio/models';
import { EventService } from '@progetto-tirocinio/services';
import { SearchService } from '../search.service';
import { combineLatest } from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import { CartService } from '@progetto-tirocinio/services';
import { UsersService } from '@progetto-tirocinio/services';
import {ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, NgFor, MatIconModule],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css',
})
export class EventsComponent implements OnInit {
  events: Event[] = [];
  filteredEvents: Event[] = [];

  constructor(
    private router: Router, 
    private eventService: EventService,
    private searchService: SearchService,
    private cartService: CartService,
    private usersService: UsersService,
  ) {}

  ngOnInit(): void {
    this.getEvents();

    combineLatest([
      this.searchService.currentSearchTermEvent,
      this.searchService.currentSearchTermArtist,
      this.searchService.currentSelectedGenre,
      this.searchService.currentStartDate,
      this.searchService.currentEndDate,
    ]).subscribe(
      ([eventTerm, artistTerm, selectedGenre, startDate, endDate]) => {
        this.filterEvents(
          eventTerm,
          artistTerm,
          selectedGenre,
          startDate,
          endDate
        );
      }
    );
  }

  getEvents(): void {
    this.eventService.getEvents().subscribe((events) => {
      this.events = events;
      this.filteredEvents = events;
    });
  }

  filterEvents(
    eventTerm: string,
    artistTerm: string,
    selectedGenre: string,
    startDate: Date | null,
    endDate: Date | null
  ) {
    this.filteredEvents = this.events.filter((event) => {
      const eventDateTime = new Date(event.dateTime).setHours(0, 0, 0, 0);

      const isEventNameMatch = event.name
        .toLowerCase()
        .includes(eventTerm.toLowerCase());
      const isArtistMatch = event.artist
        .toLowerCase()
        .includes(artistTerm.toLowerCase());
      const isGenreMatch =
        selectedGenre === '' || event.genre === selectedGenre;

      // Verifica che l'evento sia compreso nel range di date
      const isDateInRange =
        (startDate === null ||
          new Date(startDate).setHours(0, 0, 0, 0) <= eventDateTime) &&
        (endDate === null ||
          new Date(endDate).setHours(0, 0, 0, 0) >= eventDateTime);

      return isEventNameMatch && isArtistMatch && isGenreMatch && isDateInRange;
    });
  }

  addToCart(event : Event){
    this.cartService.addToCart(event)
  }

  isLogged() : boolean{
    return this.usersService.isLoggedIn()
  }

  onClickDetails(event: Event): void {
    this.router.navigate(['/detail', event.id]); // Naviga verso /detail/:id
  }
}
