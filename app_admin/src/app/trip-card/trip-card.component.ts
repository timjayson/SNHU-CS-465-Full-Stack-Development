import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../trips';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {
  @Input() trip!: Trip;

  @Output() editTrip = new EventEmitter<string>();

  onEdit(): void {
    this.editTrip.emit(this.trip.code);
  }
}
