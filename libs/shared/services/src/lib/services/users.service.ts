import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { User } from '@progetto-tirocinio/models';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private usersUrl = 'http://localhost:3000/users'; // URL to web api

  private authStatusSubject = new BehaviorSubject<boolean>(false);
  authStatus$ = this.authStatusSubject.asObservable();

  constructor(private http: HttpClient) { 
    const token = localStorage.getItem('authToken');
    if (token) {
      this.authStatusSubject.next(true); 
    } else {
      this.authStatusSubject.next(false);
    }
  }

  /** GET events from the server */
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.usersUrl).pipe(
      tap(() => console.log('UserService: fetched users')),
      catchError(this.handleError<User[]>('getUsers', []))
    );
  }

  genId(): Observable<number> {
    return this.getUsers().pipe(
      map(users => users.length > 0 ? Math.max(...users.map(user => user.id)) + 1 : 2)
    );
  }

  addUser(user: User): Observable<User> {
    console.log('Adding user:', user);
    return this.http.post<User>(this.usersUrl, user).pipe(
      tap((newUser: User) => console.log('User added:', newUser)),
      catchError(this.handleError<User>('addUser'))
    );
  }


  login(email: string, password: string): Observable<boolean> {
    const url = `${this.usersUrl}?email=${email}&password=${password}`;
    return this.http.get<User[]>(url).pipe(
      map(users => {
        const isLoggedIn = users.length > 0;
        if (isLoggedIn) {
          const user = users[0]; 
          localStorage.setItem('authToken', user.name); 
          this.authStatusSubject.next(true); 
        } else {
          this.authStatusSubject.next(false);
        }
        return isLoggedIn;
      }),
      catchError(() => {
        this.authStatusSubject.next(false);
        return of(false);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('authToken'); 
    this.authStatusSubject.next(false); 
  }

  isLoggedIn(): boolean {
    return this.authStatusSubject.getValue();
  }

  getUserName(): string | null {
    return localStorage.getItem('authToken'); 
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(error);
      return of(result as T);
    };
  }
}
