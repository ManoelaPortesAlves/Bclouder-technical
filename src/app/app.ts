import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Country, filterCountries, isCountryCollection } from './countries';
@Component({
  selector: 'app-root',
  imports: [DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('details');
  readonly countries = signal<Country[]>([]);
  readonly query = signal('');
  readonly region = signal('');
  readonly order = signal('name');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly selected = signal<Country | null>(null);
  readonly regions = computed(() =>
    [...new Set(this.countries().map((c) => c.region))].filter(Boolean).sort(),
  );
  readonly visible = computed(() =>
    filterCountries(this.countries(), this.query(), this.region(), this.order()),
  );
  constructor() {
    this.load();
  }
  load() {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    this.http
      .get<unknown>('countries.json')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          if (isCountryCollection(data)) this.countries.set(data);
          else this.error.set('Os dados recebidos não têm o formato esperado.');
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Não foi possível carregar os países. Tente novamente.');
          this.loading.set(false);
        },
      });
  }
  open(country: Country) {
    this.selected.set(country);
    this.dialog()?.nativeElement.showModal();
  }
  close() {
    this.dialog()?.nativeElement.close();
  }
}
