import { TestBed } from '@angular/core/testing';
import { SearchIndex } from './search-index';

describe('SearchIndex', () => {
  const titles = (query: string) =>
    TestBed.inject(SearchIndex)
      .search(query)
      .map((entry) => entry.title);

  it('ignora acentos e maiúsculas', () => {
    expect(titles('GRAFICOS HD')[0]).toBe('Gráficos HD');
    expect(titles('fenix')).toContain('Fênix SFC');
  });

  it('encontra personagens, grafites e áreas', () => {
    expect(titles('peabody')).toContain('Miss Peabody');
    expect(titles('magma')).toContain('Magma');
    expect(titles('camula')).toContain('Castelo da Camula');
  });

  it('põe o jogo antes dos personagens', () => {
    expect(titles('bully')[0]).toBe('Bully: Canis Canem Edit');
  });

  it('sem texto, sugere jogos e mods', () => {
    expect(titles('')).toHaveLength(13);
  });
});
