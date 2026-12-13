import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { List } from './list/list';
import { Random } from './random/random';

@Component({
  imports: [RouterOutlet, Random, List],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ProjektAngular');
  protected readonly napis: string = 'Hello World';
}
