import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  imports: [MatCardModule],
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {
  private readonly router = inject(Router);
  protected readonly url = computed(
    () => this.router.currentNavigation()?.finalUrl?.toString() ?? this.router.url,
  );
}
