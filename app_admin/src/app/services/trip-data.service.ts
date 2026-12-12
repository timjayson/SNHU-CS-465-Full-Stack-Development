import {Inject,  Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../trips';

import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { BROWSER_STORAGE } from '../storage';


@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiUrl = 'http://localhost:3000/api/trips';
  baseUrl = 'http://localhost:3000/api';

  
  constructor(
    private http: HttpClient,
   @Inject(BROWSER_STORAGE) private storage: Storage
  ) {}


  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(
      `${this.apiUrl}/${encodeURIComponent(code)}`
    );
  }
  addTrip(trip: Trip): Observable<Trip> {
  return this.http.post<Trip>(this.apiUrl, trip);
}

updateTrip(trip: Trip): Observable<Trip> {
  return this.http.put<Trip>(
    `${this.apiUrl}/${encodeURIComponent(trip.code)}`,
    trip
  );
}

deleteTrip(code: string): Observable<any> {
  return this.http.delete<any>(
    `${this.apiUrl}/${encodeURIComponent(code)}`
  );
}

login(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('login', user, passwd);
  }

  register(user: User, passwd: string): Observable<AuthResponse> {
    return this.handleAuthAPICall('register', user, passwd);
  }

  handleAuthAPICall(
    endpoint: string,
    user: User,
    passwd: string
  ): Observable<AuthResponse> {
    let formData = {
      name: user.name,
      email: user.email,
      password: passwd
    };

    return this.http.post<AuthResponse>(
      this.baseUrl + '/' + endpoint,
      formData
    );
  }


}
