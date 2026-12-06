import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Trip } from '../trips';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnChanges {
  @Input() tripCode: string = '';

  trip: Trip = new Trip();
  message = '';
  loading = false;
  saving = false;

  constructor(private tripDataService: TripDataService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tripCode'] && this.tripCode) {
      this.loadTrip();
    }
  }

  loadTrip(): void {
    this.loading = true;
    this.message = '';

    this.tripDataService.getTrip(this.tripCode).subscribe({
      next: (trip) => {
        this.trip = {
          ...trip,
          start: trip.start ? trip.start.substring(0, 10) : ''
        };
        this.loading = false;
      },
      error: (err) => {
        this.message = 'Error loading trip.';
        this.loading = false;
        console.error('Error loading trip:', err);
      }
    });
  }

  onSubmit(): void {
    this.saving = true;
    this.message = '';

    this.tripDataService.updateTrip(this.trip).subscribe({
      next: (updatedTrip) => {
        this.trip = {
          ...updatedTrip,
          start: updatedTrip.start
            ? updatedTrip.start.substring(0, 10)
            : ''
        };
        this.message = 'Trip updated successfully!';
        this.saving = false;
      },
      error: (err) => {
        this.message = err.error?.message || 'Error updating trip.';
        this.saving = false;
        console.error('Error updating trip:', err);
      }
    });
  }
}
