import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { GAMES, loadGame, loadMod } from './catalog';
import { CHARACTERS, GROUPS } from './games/bully/characters';
import { PIECE_STYLES } from './games/getting-up/pieces';
import { AREAS } from './games/yu-gi-oh-gx/areas';

describe('catálogo', () => {
  it('não repete endereços', () => {
    const slugs = GAMES.map((game) => game.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(GAMES.map((game) => game.slug))('carrega %s e todos os seus mods', async (slug) => {
    const game = await loadGame(slug);
    expect(game?.about.length).toBeGreaterThan(0);
    for (const { slug: modSlug } of game?.mods ?? []) {
      const mod = await loadMod(slug, modSlug);
      expect(mod?.steps.length).toBeGreaterThan(0);
      expect(mod?.iso.sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  it('tem o ZIP de cada mod, com o tamanho mostrado na página', () => {
    for (const { download } of GAMES.flatMap((game) => game.mods)) {
      expect(statSync(join('public/downloads', download.file)).size).toBe(download.bytes);
    }
  });

  it('devolve undefined para endereços desconhecidos', async () => {
    expect(await loadGame('nada')).toBeUndefined();
    expect(await loadMod('bully', 'nada')).toBeUndefined();
  });

  it('tem a quantidade certa de personagens, grafites e áreas', () => {
    expect(CHARACTERS).toHaveLength(234);
    expect(GROUPS).toHaveLength(17);
    expect(CHARACTERS.filter((character) => character.media)).toHaveLength(5);
    expect(PIECE_STYLES.flatMap((style) => style.pieces)).toHaveLength(87);
    expect(AREAS.groups).toHaveLength(12);
    expect(AREAS.groups.flatMap((group) => group.items)).toHaveLength(104);
  });
});

describe('textos do projeto', () => {
  it('não usam travessão', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(ts|html|scss|css)$/.test(file))
      .map((file) => join('src', file));
    const dash = /[\u2013\u2014]/;
    expect(files.filter((file) => dash.test(readFileSync(file, 'utf8')))).toEqual([]);
  });
});
