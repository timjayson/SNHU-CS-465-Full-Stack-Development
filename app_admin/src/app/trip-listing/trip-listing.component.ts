import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../trips';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { EditTripComponent } from '../edit-trip/edit-trip.component';
import { RouterLink } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';


@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, RouterLink, TripCardComponent, EditTripComponent],
  templateUrl: './trip-listing.component.html',
  styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  selectedTripCode: string = '';

selectTrip(code: string): void {
  this.selectedTripCode = code;
}

deleteTrip(code: string): void {
  this.tripDataService.deleteTrip(code).subscribe({
    next: () => {
      this.trips = this.trips.filter(trip => trip.code !== code);

      if (this.selectedTripCode === code) {
        this.selectedTripCode = '';
      }
    },
    error: (err) => {
      console.error('Error deleting trip:', err);
      alert('Unable to delete trip. Please try again.');
    }
  });
}

public isLoggedIn(): boolean {
  return this.authenticationService.isLoggedIn();
}


  constructor(private tripDataService: TripDataService, private authenticationService: AuthenticationService) {}

  ngOnInit(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips) => {
        this.trips = trips;
      },
      error: (err) => {
        console.error('Error retrieving trips:', err);
      }
    });
  }
}
