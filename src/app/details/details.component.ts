import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Measurement, WeatherLocation, WeatherService } from '../services/weather.service';

@Component({
  imports: [MatCardModule],
  selector: 'app-details',
  templateUrl: './details.component.html',
})
export class DetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly weather = inject(WeatherService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly location = signal<WeatherLocation | undefined>(undefined);
  protected readonly measurements = signal<Measurement[]>([]);

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const id = Number(params.get('id'));
      this.location.set(this.weather.getLocations().find(location => location.id === id));
      this.measurements.set(this.weather.getMeasurements(id));
    });
  }
}
