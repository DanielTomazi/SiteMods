import { TestBed } from '@angular/core/testing';
import { SearchIndex } from './search-index';

describe('SearchIndex', () => {
  const titles = (query: string) =>
    TestBed.inject(SearchIndex)
      .search(query)
      .map((entry) => entry.title);

  it('ignora acentos e maiúsculas', () => {
    expect(titles('GRAFICOS')[0]).toBe('Gráficos HD');
    expect(titles('onca')).toContain('Onça-pintada');
  });

  it('encontra personagens e grafites', () => {
    expect(titles('peabody')).toContain('Miss Peabody');
    expect(titles('lava')).toContain('Lava');
  });

  it('põe o jogo antes dos personagens', () => {
    expect(titles('bully')[0]).toBe('Bully: Canis Canem Edit');
  });

  it('sem texto, sugere jogos e mods', () => {
    expect(titles('')).toHaveLength(7);
  });
});
