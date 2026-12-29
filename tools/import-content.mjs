/**
 * Importa imagens, pacotes para download e dados do repositório GamingMods.
 *
 *   npm run content:import -- "C:\caminho\para\GamingMods"
 *
 * Gera as imagens em public/media, os ZIPs em public/downloads e os arquivos
 * *.generated.ts em src/app/content.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, parse, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { zipSync } from 'fflate';
import sharp from 'sharp';

const [source] = process.argv.slice(2);
if (!source) {
  console.error('Informe a pasta do repositório GamingMods.');
  process.exit(1);
}

const root = resolve(import.meta.dirname, '..');
const mediaDir = join(root, 'public/media');
const downloadsDir = join(root, 'public/downloads');
const contentDir = join(root, 'src/app/content');
const games = join(resolve(source), 'Jogos');

const BULLY = join(games, 'Bully-Canis-Canem-Edit-PS2/Mods/Mod-Menu-de-Personagens');
const POTTER = join(games, 'Harry-Potter-and-the-Sorcerers-Stone-PS2/Mods/Mod-Graficos-HD');
const GETTING_UP = join(games, 'Marc-Eckos-Getting-Up-PS2/Mods');
const GRAFFITI = join(GETTING_UP, 'Mod-Grafites-Novos');
const TEN_PIECES = join(GETTING_UP, 'Mod-10-Grafites-por-Fase');
const REMASTER = join(GETTING_UP, 'Mod-Graficos-Remasterizados');
const TAG_FORCE = join(games, 'Yu-Gi-Oh-GX-Tag-Force-Evolution-PS2/Mods');
const THREE_COPIES = join(TAG_FORCE, 'Mod-3-Copias-de-Cada-Carta');
const ALL_PACKS = join(TAG_FORCE, 'Mod-Todos-os-Packs-na-Loja');
const NEW_AREAS = join(TAG_FORCE, 'Mod-Novas-Areas');
const EXAM = join(TAG_FORCE, 'Mod-Exame-de-Admissao');

const PACKAGES = {
  'bully/menu-de-personagens': BULLY,
  'getting-up/grafites-novos': GRAFFITI,
  'getting-up/dez-grafites-por-fase': TEN_PIECES,
  'getting-up/graficos-remasterizados': REMASTER,
  'harry-potter/graficos-hd': POTTER,
  'yu-gi-oh-gx/tres-copias-de-cada-carta': THREE_COPIES,
  'yu-gi-oh-gx/todos-os-packs-na-loja': ALL_PACKS,
  'yu-gi-oh-gx/novas-areas': NEW_AREAS,
  'yu-gi-oh-gx/exame-de-admissao': EXAM,
};

const WIDTHS = [480, 960, 1600];
const manifest = {};

const cover = (serial) =>
  `https://raw.githubusercontent.com/xlenore/ps2-covers/main/covers/default/${serial}.jpg`;
const steam = (path) =>
  `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${path}.1920x1080.jpg`;
const libretro = (path) =>
  `https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/${path}`;

const potterFile = encodeURIComponent("Harry Potter and the Sorcerer's Stone (USA) (En,Es).png");
const yugiohFile = encodeURIComponent(
  'Yu-Gi-Oh! GX - Tag Force Evolution (Europe) (En,Fr,De,Es,It).png',
);

const REMOTE = {
  'getting-up/cover': cover('SLUS-21032'),
  'getting-up/screens/trem': steam('260190/ss_011ceae09439ee126c8ebb394a1e80d92317e2c5'),
  'getting-up/screens/escalada': steam('260190/ss_fe10640f9c354aaebc80ee87dd7a11e0446761dc'),
  'getting-up/screens/combate': steam('260190/ss_3e5ae1c140a902ec9bbd60e168a05e6c07b0ffe7'),
  'getting-up/screens/furtividade': steam('260190/ss_5a74e7ee7ee753810dbae948179d93225741d6ed'),
  'harry-potter/cover': cover('SLUS-20826'),
  'harry-potter/screens/titulo': libretro(`Named_Titles/${potterFile}`),
  'harry-potter/screens/feijoezinhos': libretro(`Named_Snaps/${potterFile}`),
  'bully/cover': cover('SLUS-21269'),
  'bully/screens/academia': steam('12200/0000006056'),
  'bully/screens/quimica': steam('12200/0000006055'),
  'bully/screens/corredor': steam('12200/0000006059'),
  'bully/screens/parque': steam('12200/0000006051'),
  'yu-gi-oh-gx/cover': cover('SLES-55017'),
  'yu-gi-oh-gx/screens/titulo': libretro(`Named_Titles/${yugiohFile}`),
  'yu-gi-oh-gx/screens/loja': libretro(`Named_Snaps/${yugiohFile}`),
};

/** Comparativos lado a lado: divisória e altura da faixa com a etiqueta, em pixels. */
const COMPARISONS = [
  {
    key: 'harry-potter/graficos-hd',
    folder: POTTER,
    gap: 8,
    label: 58,
    scenes: [
      'personagem-frente',
      'personagem-costas',
      'dormitorio',
      'escada',
      'olivaras',
      'detalhe-dormitorio',
      'detalhe-escada',
      'detalhe-olivaras',
    ],
  },
  {
    key: 'getting-up/graficos-remasterizados',
    folder: REMASTER,
    gap: 6,
    label: 50,
    scenes: ['telhado', 'detalhe-parede', 'patio', 'detalhe-muro', 'passarela'],
  },
];

/** Folhas com as áreas do Novas Áreas, na ordem da lista do mod: 3 por linha, com o nome em cima. */
const AREA_SHEETS = {
  files: [
    'academia-1',
    'academia-2',
    'slifer-e-ra',
    'obelisco-masculino',
    'obelisco-feminino',
    'dormitorio-abandonado',
    'floresta',
    'porto-penhasco-e-praia',
    'vulcao-e-laboratorio',
  ],
  columns: 3,
  cell: { width: 600, height: 400 },
  label: 32,
};

/** Salva a imagem em todas as larguras úteis e registra as dimensões no manifesto. */
async function save(key, input) {
  const buffer = await input.png().toBuffer();
  const { width, height } = await sharp(buffer).metadata();
  const widths = [...WIDTHS.filter((candidate) => candidate < width), width];

  await mkdir(dirname(join(mediaDir, key)), { recursive: true });
  await Promise.all(
    widths.map((size) =>
      sharp(buffer)
        .resize({ width: size })
        .webp({ quality: 82, effort: 6 })
        .toFile(join(mediaDir, `${key}-${size}.webp`)),
    ),
  );
  manifest[key] = { width, height, widths };
}

async function importRemote() {
  for (const [key, url] of Object.entries(REMOTE)) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} em ${url}`);
    const image = sharp(Buffer.from(await response.arrayBuffer()));
    const { width, height } = await image.metadata();
    const framed = key === 'harry-potter/screens/titulo';
    await save(
      key,
      framed ? image.extract({ left: 20, top: 2, width: width - 40, height: height - 4 }) : image,
    );
  }
}

/** Fundos largos das páginas. Nas capturas, o corte tira os marcadores da tela do jogo. */
async function importBackdrops() {
  const download = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} em ${url}`);
    return sharp(Buffer.from(await response.arrayBuffer()));
  };
  const bully =
    'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12200/library_hero_2x.jpg';
  await save('bully/backdrop', (await download(bully)).resize({ width: 2560 }));

  const train = await download(REMOTE['getting-up/screens/trem']);
  await save(
    'getting-up/backdrop',
    train.extract({ left: 0, top: 110, width: 1024, height: 520 }).resize({ width: 1600 }),
  );

  const dormitory = sharp(join(POTTER, 'Galeria/dormitorio.jpg'));
  await save(
    'harry-potter/backdrop',
    dormitory.extract({ left: 1288, top: 236, width: 1280, height: 424 }).resize({ width: 1600 }),
  );

  const duel = await download(REMOTE['yu-gi-oh-gx/cover']);
  await save(
    'yu-gi-oh-gx/backdrop',
    duel.extract({ left: 0, top: 150, width: 512, height: 228 }).resize({ width: 1600 }).blur(3),
  );
}

/** Separa os dois lados de cada comparativo e tira a faixa com a etiqueta. */
async function importComparisons() {
  for (const { key, folder, gap, label, scenes } of COMPARISONS) {
    for (const name of scenes) {
      const file = join(folder, 'Galeria', `${name}.jpg`);
      const { width, height } = await sharp(file).metadata();
      const half = (width - gap) / 2;
      const crop = { top: 0, width: half, height: height - label };
      await save(`${key}/${name}-antes`, sharp(file).extract({ left: 0, ...crop }));
      await save(`${key}/${name}-depois`, sharp(file).extract({ left: half + gap, ...crop }));
    }
  }
}

/** Salva todas as imagens de uma pasta, com o nome do arquivo no fim da chave. */
async function saveFolder(key, folder, pattern = /./) {
  for (const file of (await readdir(folder)).filter((name) => pattern.test(name))) {
    await save(`${key}/${parse(file).name}`, sharp(join(folder, file)));
  }
}

async function importLocal() {
  await saveFolder('getting-up/grafites-novos/pecas', join(GRAFFITI, 'Galeria/desenhos'));
  await saveFolder('getting-up/grafites-novos/no-jogo', join(GRAFFITI, 'Galeria/no-jogo'));
  await saveFolder('getting-up/dez-grafites-por-fase', join(TEN_PIECES, 'Galeria'));
  await save(
    'getting-up/graficos-remasterizados/tela-cheia',
    sharp(join(REMASTER, 'Galeria/tela-cheia.jpg')),
  );
  await saveFolder('bully/menu-de-personagens', join(BULLY, 'Galeria'));
  await saveFolder('yu-gi-oh-gx/exame-de-admissao', join(EXAM, 'Galeria'));
  await saveFolder('yu-gi-oh-gx/novas-areas', join(NEW_AREAS, 'Galeria'));
}

/** Lê os grafites das instruções do mod: um título por tipo e uma linha de tabela por desenho. */
async function readPieces() {
  const text = await readFile(join(GRAFFITI, 'Instrucoes.md'), 'utf8');
  const section = text.slice(
    text.indexOf('### Todos os Pieces'),
    text.indexOf('## Arquivos do mod'),
  );
  const row = /src="Galeria\/desenhos\/([^"]+)\.png"[^|]*\| \*\*(.+?)\*\*<br>(.+?) \|/g;
  return section
    .split('\n#### ')
    .slice(1)
    .map((block) => ({
      name: block.slice(0, block.indexOf('\n')).trim(),
      pieces: [...block.matchAll(row)].map(([, id, name, description]) => ({
        id,
        name,
        description,
      })),
    }));
}

/** Lê a lista de áreas do mod, separada pelos lugares do mapa que estão na tabela das instruções. */
async function readAreas() {
  const { areas } = JSON.parse(await readFile(join(NEW_AREAS, 'Arquivos/remendos.json'), 'utf8'));
  const text = await readFile(join(NEW_AREAS, 'Instrucoes.md'), 'utf8');
  const section = text.slice(text.indexOf('## Lista de áreas'), text.indexOf('## Quem vai aonde'));
  let start = 0;
  const groups = [...section.matchAll(/^\| (.+?) \| (\d+) \| (.+) \|$/gm)].map(
    ([, place, count, names]) => {
      const slice = areas.slice(start, (start += Number(count)));
      if (slice.join(', ') !== names) throw new Error(`Lista de áreas diferente em ${place}.`);
      return {
        name: place.replace(/^Dormitório (?=[A-Z])/, ''),
        areas: slice.map((name) => ({ id: slugify(name), name })),
      };
    },
  );
  if (start !== areas.length) throw new Error('A tabela não tem todas as áreas.');
  return groups;
}

function slugify(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
}

/** Recorta cada área das folhas. A última linha, quando tem uma área só, fica centralizada. */
async function importAreas(groups) {
  const { files, columns, cell, label } = AREA_SHEETS;
  const ids = groups.flatMap((group) => group.areas.map(({ id }) => id));
  const total = ids.length;
  for (const file of files) {
    const sheet = join(NEW_AREAS, 'Galeria', `${file}.jpg`);
    const { height } = await sharp(sheet).metadata();
    const rows = height / cell.height;
    const corner = { left: 0, top: (rows - 1) * cell.height, ...cell };
    const { channels } = await sharp(await sharp(sheet).extract(corner).toBuffer()).stats();
    const single = channels[0].stdev < 2;
    const count = single ? (rows - 1) * columns + 1 : rows * columns;
    for (const [index, id] of ids.splice(0, count).entries()) {
      const column = single && index === count - 1 ? 1 : index % columns;
      const crop = {
        left: column * cell.width,
        top: Math.floor(index / columns) * cell.height + label,
        width: cell.width,
        height: cell.height - label,
      };
      await save(`yu-gi-oh-gx/novas-areas/areas/${id}`, sharp(sheet).extract(crop));
    }
  }
  if (ids.length) throw new Error(`Faltou imagem para ${ids.length} de ${total} áreas.`);
}

/** Lê a tabela LISTA do menu.lua: nome da categoria seguido de pares (modelo, nome). */
async function readCharacters() {
  const code = await readFile(join(BULLY, 'Arquivos/menu.lua'), 'latin1');
  const start = code.indexOf('local LISTA = {');
  const table = code.slice(start, code.indexOf('\n}', start));
  return table
    .split(/\n {2}\{/)
    .slice(1)
    .map((block) => {
      const [name, ...pairs] = [...block.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(([, text]) =>
        text.replace(/\\(\d{3})/g, (_, charCode) => String.fromCharCode(Number(charCode))),
      );
      return { name, characters: pairs.filter((_, index) => index % 2 === 1) };
    });
}

/** Dia do último commit que mexeu na pasta. Precisa do histórico completo do repositório. */
function lastCommitDate(folder) {
  const args = ['log', '-1', '--format=%cs', '--', folder];
  return execFileSync('git', args, { cwd: folder, encoding: 'utf8' }).trim();
}

/** Empacota a pasta de cada mod, com arquivos, instruções e imagens. */
async function buildPackages() {
  const downloads = {};
  await mkdir(downloadsDir, { recursive: true });
  for (const [key, folder] of Object.entries(PACKAGES)) {
    const entries = (await readdir(folder, { recursive: true, withFileTypes: true })).filter(
      (entry) => entry.isFile() && entry.name !== '.gitkeep',
    );
    const files = {};
    for (const entry of entries) {
      const path = join(entry.parentPath, entry.name);
      const name = `${basename(folder)}${path.slice(folder.length).replaceAll('\\', '/')}`;
      files[name] = [await readFile(path), { mtime: '2026-01-01' }];
    }
    const zip = zipSync(files, { level: 9 });
    const file = `${key.replace('/', '-')}.zip`;
    await writeFile(join(downloadsDir, file), zip);
    downloads[key] = {
      file,
      bytes: zip.length,
      files: entries.length,
      updated: lastCommitDate(folder),
    };
  }
  return downloads;
}

async function writeGenerated(file, name, value) {
  const header = '// Arquivo gerado por tools/import-content.mjs. Não edite à mão.\n';
  await writeFile(
    join(contentDir, file),
    `${header}export const ${name} = ${JSON.stringify(value, null, 2)} as const;\n`,
  );
}

await rm(mediaDir, { recursive: true, force: true });
await mkdir(join(contentDir, 'games/bully'), { recursive: true });

await rm(downloadsDir, { recursive: true, force: true });
await importRemote();
await importBackdrops();
await importComparisons();
await importLocal();

const areas = await readAreas();
await importAreas(areas);
const characters = await readCharacters();
await writeGenerated('media.generated.ts', 'MEDIA', manifest);
await writeGenerated('downloads.generated.ts', 'DOWNLOADS', await buildPackages());
const pieces = await readPieces();
await writeGenerated('games/getting-up/pieces.generated.ts', 'PIECE_GROUPS', pieces);
await writeGenerated('games/bully/characters.generated.ts', 'CHARACTER_GROUPS', characters);

await writeGenerated('games/yu-gi-oh-gx/areas.generated.ts', 'AREA_GROUPS', areas);

const count = (groups, key) => groups.reduce((sum, group) => sum + group[key].length, 0);
console.log(
  `${Object.keys(manifest).length} imagens, ${count(characters, 'characters')} personagens, ${count(pieces, 'pieces')} grafites e ${count(areas, 'areas')} áreas importados.`,
);
