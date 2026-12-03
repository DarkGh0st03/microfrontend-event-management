import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Event } from '@progetto-tirocinio/models';

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private eventsUrl = 'http://localhost:3000/events'; // URL to web api

  constructor(private http: HttpClient) {}

  /** GET events from the server */
  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.eventsUrl).pipe(
      tap(() => console.log('EventService: fetched events')),
      catchError(this.handleError<Event[]>('getEvents', []))
    );
  }
  
  getEventById(id: number): Observable<Event> {
    const url = `${this.eventsUrl}/${id}`;
    return this.http.get<Event>(url).pipe(
      tap(() => console.log(`EventService: fetched event id=${id}`)),
      catchError(this.handleError<Event>(`getEventById id=${id}`))
    );
  }

  getGenres(): Observable<string[]> {
    return this.getEvents().pipe(
      tap(() => console.log('EventService: fetched events')), // Logging
      map((events) => {
        const genres = events.map((event) => event.genre);
        return Array.from(new Set(genres)); 
      }),
      catchError(this.handleError<string[]>('getGenres', [])) 
    );
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      return of(result as T);
    };
  }
}
