import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List {
  protected readonly elementy = signal<string[]>([]);

  protected dodaj(tekst: string): void {
    if (tekst.trim()) {
      this.elementy.update(elementy => [...elementy, tekst]);
    }
  }

  protected usun(indeks: number): void {
    this.elementy.update(elementy => elementy.filter((_, pozycja) => pozycja !== indeks));
  }
}
