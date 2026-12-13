import { Component, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { WeatherLocation, WeatherService } from '../services/weather.service';

@Component({
  selector: 'app-locations',
  imports: [MatCardModule, RouterLink],
  templateUrl: './locations.component.html',
})
export class LocationsComponent implements OnInit {
  private readonly weather = inject(WeatherService);
  protected readonly locations = signal<WeatherLocation[]>([]);

  ngOnInit(): void {
    this.locations.set(this.weather.getLocations());
  }
}
