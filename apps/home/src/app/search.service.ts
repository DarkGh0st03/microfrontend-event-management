import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private searchTermEvent = new BehaviorSubject<string>('');
  currentSearchTermEvent = this.searchTermEvent.asObservable();

  private searchTermArtist = new BehaviorSubject<string>('');
  currentSearchTermArtist = this.searchTermArtist.asObservable();

  private selectedGenre = new BehaviorSubject<string>('');
  currentSelectedGenre = this.selectedGenre.asObservable();

  private startDate = new BehaviorSubject<Date | null>(null);
  private endDate = new BehaviorSubject<Date | null>(null);

  currentStartDate = this.startDate.asObservable();
  currentEndDate = this.endDate.asObservable();

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  constructor() {}

  updateSearchTermEvent(term: string) {
    this.searchTermEvent.next(term);
  }

  updateSearchTermArtist(term: string) {
    this.searchTermArtist.next(term);
  }

  updateSelectedGenre(genre: string) {
    this.selectedGenre.next(genre);
  }

  updateStartDate(startDate: Date | null) {
    this.startDate.next(startDate);
  }

  updateEndDate(endDate: Date | null) {
    this.endDate.next(endDate);
  }
}
