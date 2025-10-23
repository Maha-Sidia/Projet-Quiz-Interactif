import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

declare var google: any;

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:5000';  // Update with your Flask API URL
  constructor(private http: HttpClient, private router: Router) { }

  // Fetch all non-confirmed demandes
  getDemandesNonConfirmees(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/get_demandes?confirmed=0`).pipe(
      tap(response => console.log('Demandes fetched successfully', response)),
      catchError(error => {
        console.error('Error fetching demandes', error);
        return throwError(error);
      })
    );
  }

  confirmDemande(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/confirm_demande/${id}`, {}).pipe(
      tap(response => console.log('Demande confirmed', response)),
      catchError(error => {
        console.error('Error confirming demande', error);
        return throwError(error);
      })
    );
  }
  
  // Sign out method
  signOut(): void {
    google.accounts.id.disableAutoSelect();
    sessionStorage.removeItem("loggedInUser");
    this.router.navigate(['/']);
  }

  // Save user data to the backend
  saveUserData(user: any): void {
    this.http.post(`${this.apiUrl}/add_user`, user).pipe(
      tap(response => console.log('User data saved', response)),
      catchError(error => {
        console.error('Error saving user data', error);
        return throwError(error);
      })
    ).subscribe();  // Make sure to subscribe to the observable
  }

  // Handle user login and navigate based on role
  login(credential: string): void {
    const payload = this.decodeToken(credential);

    if (!payload) {
      console.error('Invalid token');
      return;
    }

    this.http.post(`${this.apiUrl}/login`, payload).pipe(
      tap((data: any) => {
        console.log("eeeee",data)
        sessionStorage.setItem("loggedInUser", JSON.stringify(data.user));

        // Navigate based on user role
        if (data.user.role === 'admin') {
          this.router.navigate(['admin']);
        } else {
          this.router.navigate(['profile']);
        }
      }),
      catchError(error => {
        console.error('Error logging in', error);
        alert('Login failed. Please check your credentials.');
        return throwError(error);
      })
    ).subscribe();  // Make sure to subscribe to the observable
  }

  // Decode JWT token
  private decodeToken(token: string) {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch (e) {
      console.error('Error decoding token', e);
      return null;
    }
  }
  getQuizQuestions(quizId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/get_quiz/${quizId}`).pipe(
      catchError(error => {
        console.error('Error fetching quiz questions', error);
        return throwError(error);
      })
    );
  }

  // Soumettre les réponses du quiz
  submitResponses(userResponses: { [questionId: number]: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/submit_quiz`, { userResponses });
  }

  getHistoriques(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/historiques`).pipe(
      tap(response => console.log('Historiques fetched successfully', response)),
      catchError(error => {
        console.error('Error fetching historiques', error);
        return throwError(error);
      })
    );
  }

   // Get results
   getResults(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/api/results`).pipe(
      catchError(error => {
        console.error('Error fetching results', error);
        return throwError(error);
      })
    );
  }
  
}
