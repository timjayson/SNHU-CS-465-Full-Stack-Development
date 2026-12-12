import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../trips';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent {
  @Input() trip!: Trip;

  @Output() editTrip = new EventEmitter<string>();

  constructor(
    private authenticationService: AuthenticationService
  ) { }

  public isLoggedIn(): boolean {
     return this.authenticationService.isLoggedIn();
  }

  onEdit(): void {
    this.editTrip.emit(this.trip.code);
  }
}
