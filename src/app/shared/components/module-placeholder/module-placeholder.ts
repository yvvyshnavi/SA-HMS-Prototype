import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-module-placeholder',
  standalone: true,
  template: `
    <div class="placeholder">
      <h1 class="title">{{ title }}</h1>
      <p class="subtitle">This module is not built yet.</p>
    </div>
  `,
  styles: `
    .placeholder {
      @apply rounded-2xl bg-white p-8 shadow-sm border border-slate-200;
    }
    .title {
      @apply text-2xl font-bold text-slate-800;
    }
    .subtitle {
      @apply mt-2 text-slate-500;
    }
  `,
})
export class ModulePlaceholder {
  private readonly route = inject(ActivatedRoute);
  readonly title = this.route.snapshot.data['title'] as string;
}
