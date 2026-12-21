export interface Country {
  code: string;
  name: string;
  official: string;
  capital: string[];
  region: string;
  subregion: string;
  flag: string;
  area: number;
  languages: string[];
  currencies: string[];
}
export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim();
}
export function isCountryCollection(value: unknown): value is Country[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (country) =>
        country &&
        typeof country.code === 'string' &&
        typeof country.name === 'string' &&
        typeof country.official === 'string' &&
        typeof country.region === 'string' &&
        typeof country.subregion === 'string' &&
        typeof country.flag === 'string' &&
        typeof country.area === 'number' &&
        Number.isFinite(country.area) &&
        ['capital', 'languages', 'currencies'].every(
          (key) =>
            Array.isArray(country[key]) &&
            country[key].every((entry: unknown) => typeof entry === 'string'),
        ),
    )
  );
}
export function filterCountries(
  countries: Country[],
  query: string,
  region: string,
  order: string,
): Country[] {
  const term = normalize(query);
  return countries
    .filter(
      (country) =>
        (!region || country.region === region) &&
        normalize(
          [country.name, country.official, country.code, ...country.capital].join(' '),
        ).includes(term),
    )
    .sort((a, b) =>
      order === 'area'
        ? b.area - a.area || a.name.localeCompare(b.name, 'pt-BR')
        : a.name.localeCompare(b.name, 'pt-BR'),
    );
}
