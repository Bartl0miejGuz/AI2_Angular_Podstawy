import { Component, inject, input, linkedSignal } from '@angular/core';
import { Random as RandomService } from '../services/random';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  readonly max = input.required<number>();

  private readonly randomService = inject(RandomService);
  protected readonly liczba = linkedSignal(() => this.randomService.losuj(this.max()));

  protected losuj(): void {
    this.liczba.set(this.randomService.losuj(this.max()));
  }
}
