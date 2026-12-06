import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Trip } from '../trips';
import { TripDataService } from '../services/trip-data.service';



@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.component.html',
  styleUrl: './add-trip.component.css'
})
export class AddTripComponent {
  newTrip: Trip = new Trip();
  message = '';
  saving = false;

  constructor(private tripDataService: TripDataService) {}

  onSubmit(): void {
    this.saving = true;
    this.message = '';

    this.tripDataService.addTrip(this.newTrip).subscribe({
      next: () => {
        this.message = 'Trip added successfully!';
        this.newTrip = new Trip();
        this.saving = false;
      },
      error: (err) => {
        this.message = err.error?.message || 'Error adding trip.';
        this.saving = false;
        console.error('Error adding trip:', err);
      }
    });
  }
}
