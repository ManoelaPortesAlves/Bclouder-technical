import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';
import snapshot from '../../public/countries.json';
import { Country, filterCountries, isCountryCollection } from './countries';

const countries: Country[] = [
  {
    code: 'BRA',
    name: 'Brasil',
    official: 'República do Brasil',
    capital: ['Brasília'],
    region: 'Americas',
    subregion: 'South America',
    flag: '🇧🇷',
    area: 8515767,
    languages: ['Portuguese'],
    currencies: ['BRL'],
  },
  {
    code: 'PRT',
    name: 'Portugal',
    official: 'República Portuguesa',
    capital: ['Lisboa'],
    region: 'Europe',
    subregion: 'Southern Europe',
    flag: '🇵🇹',
    area: 92090,
    languages: ['Portuguese'],
    currencies: ['EUR'],
  },
];
describe('Country explorer', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }),
  );
  afterEach(() => TestBed.inject(HttpTestingController).verify());
  it('loads data and searches accented capitals', () => {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(HttpTestingController).expectOne('countries.json').flush(countries);
    fixture.componentInstance.query.set('brasilia');
    fixture.detectChanges();
    expect(fixture.componentInstance.visible().map((c) => c.code)).toEqual(['BRA']);
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Encontre um país');
  });
  it('retries failed requests', () => {
    const fixture = TestBed.createComponent(App),
      http = TestBed.inject(HttpTestingController);
    http
      .expectOne('countries.json')
      .flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    expect(fixture.componentInstance.error()).toContain('Não foi possível');
    fixture.componentInstance.load();
    http.expectOne('countries.json').flush(countries);
    expect(fixture.componentInstance.error()).toBe('');
    expect(fixture.componentInstance.countries()).toHaveLength(2);
  });
  it('rejects malformed HTTP 200 payloads', () => {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(HttpTestingController).expectOne('countries.json').flush({ success: false });
    expect(fixture.componentInstance.error()).toContain('formato esperado');
  });
  it('combines filters and sorts by area without mutating input', () => {
    expect(filterCountries(countries, '', 'Europe', 'name')[0].code).toBe('PRT');
    expect(filterCountries(countries, 'lisboa', 'Americas', 'name')).toEqual([]);
    expect(filterCountries([...countries].reverse(), '', '', 'area')[0].code).toBe('BRA');
    expect(countries[0].code).toBe('BRA');
  });
});

it('bundles a valid country collection with unique codes', () => {
  expect(isCountryCollection(snapshot)).toBe(true);
  expect(snapshot.length).toBeGreaterThan(200);
  expect(new Set(snapshot.map((country) => country.code)).size).toBe(snapshot.length);
});
