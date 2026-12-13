import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {
  private readonly router = inject(Router);
  protected readonly url = computed(
    () => this.router.currentNavigation()?.finalUrl?.toString() ?? this.router.url,
  );
}
