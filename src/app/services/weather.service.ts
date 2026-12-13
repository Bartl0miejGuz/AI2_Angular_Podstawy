import { Injectable, inject } from '@angular/core';

export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
}

export interface Measurement {
  date: string;
  celsius: number;
}

@Injectable({ providedIn: 'root' })
class LocationsStub {
  readonly locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL' },
    { id: 2, city: 'Police', country: 'PL' },
  ];
}

@Injectable({ providedIn: 'root' })
class MeasurementsStub {
  readonly byLocation: Record<number, Measurement[]> = {
    1: [
      { date: '2026-10-01', celsius: 7 },
      { date: '2026-10-19', celsius: 8 },
      { date: '2026-10-21', celsius: 11 },
      { date: '2026-11-24', celsius: 4 },
      { date: '2026-11-27', celsius: 6 },
      { date: '2026-11-28', celsius: 7 },
      { date: '2026-11-29', celsius: 5 },
      { date: '2026-11-30', celsius: 4 },
      { date: '2026-12-01', celsius: 6 },
    ],
    2: [
      { date: '2026-11-27', celsius: 5 },
      { date: '2026-11-28', celsius: 6 },
      { date: '2026-11-29', celsius: 4 },
      { date: '2026-11-30', celsius: 3 },
      { date: '2026-12-01', celsius: 5 },
    ],
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private readonly locationsStub = inject(LocationsStub);
  private readonly measurementsStub = inject(MeasurementsStub);

  getLocations(): WeatherLocation[] {
    return this.locationsStub.locations;
  }

  getMeasurements(id: number): Measurement[] {
    return this.measurementsStub.byLocation[id] ?? [];
  }
}
