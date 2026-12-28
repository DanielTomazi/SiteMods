/**
 * Importa imagens, pacotes para download e dados do repositório GamingMods.
 *
 *   npm run content:import -- "C:\caminho\para\GamingMods"
 *
 * Gera as imagens em public/media, os ZIPs em public/downloads e os arquivos
 * *.generated.ts em src/app/content.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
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
const GETTING_UP = join(games, 'Marc-Eckos-Getting-Up-PS2/Mods/Mod-Grafites-Novos');

const PACKAGES = {
  'bully/menu-de-personagens': BULLY,
  'getting-up/grafites-novos': GETTING_UP,
  'harry-potter/graficos-hd': POTTER,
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

const COMPARISONS = [
  'personagem-frente',
  'personagem-costas',
  'dormitorio',
  'escada',
  'olivaras',
  'detalhe-dormitorio',
  'detalhe-escada',
  'detalhe-olivaras',
];

const PIECES = [
  'throw-up-chiclete',
  'throw-up-sfc-cromado',
  'throw-up-gosma',
  'throw-up-rosquinha',
  'throw-up-gelo',
  'throw-up-free-baloes',
  'throw-up-palmeiras',
  'wildstyle-setas',
  'wildstyle-lava',
  'wildstyle-selva',
  'wildstyle-neon',
  'wildstyle-free-cristal',
  'wildstyle-copacabana',
  'mural-metro-dragao',
  'mural-astronauta',
  'mural-gorila-rei',
  'mural-onca',
  'mural-baleia',
  'mural-robo-boombox',
  'roll-up-monstrinhos',
  'roll-up-still-free',
  'roll-up-a-rua-e-nossa',
  'roll-up-lata',
  'lambe-lambe-make-noise',
  'lambe-lambe-pombo-general',
  'lambe-lambe-procurado',
  'lambe-lambe-turn-it-off',
];

const SPRAYS = [
  ['lata-rei', [57, 220, 242]],
  ['caveira-coroada', [255, 87, 56]],
  ['assinatura-coroa', [255, 255, 255]],
  ['polvo', [184, 108, 255]],
  ['never-sleep', [255, 208, 56]],
  ['assinatura-riscada', [255, 255, 255]],
  ['boombox', [112, 230, 88]],
  ['disco-voador', [108, 255, 190]],
];
const POSTERS = ['king-can', 'they-watch', 'last-train', 'paint-never-dies'];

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

/** Os comparativos vêm lado a lado, com 8 px de divisória e uma etiqueta no rodapé. */
async function importComparisons() {
  const gap = 8;
  const label = 58;
  for (const name of COMPARISONS) {
    const file = join(POTTER, 'Galeria', `${name}.jpg`);
    const { width, height } = await sharp(file).metadata();
    const half = (width - gap) / 2;
    const crop = { top: 0, width: half, height: height - label };
    await save(`harry-potter/graficos-hd/${name}-antes`, sharp(file).extract({ left: 0, ...crop }));
    await save(
      `harry-potter/graficos-hd/${name}-depois`,
      sharp(file).extract({ left: half + gap, ...crop }),
    );
  }
}

/** Isola o desenho de cada spray: fica só o que está entre a cor do fundo e a cor da tinta. */
async function importFreeform() {
  const sheet = join(GETTING_UP, 'Galeria/desenhos/freeform.png');
  const cell = { width: 300, height: 250 };

  for (const [index, [name, paint]] of SPRAYS.entries()) {
    const { data, info } = await sharp(sheet)
      .extract({ left: (index % 4) * 300, top: Math.floor(index / 4) * 250, ...cell })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const ground = [...data.subarray((info.width - 1) * 3 + 120 * info.width * 3).subarray(0, 3)];
    const axis = paint.map((channel, i) => channel - ground[i]);
    const length = axis.reduce((sum, value) => sum + value * value, 0);
    const output = Buffer.alloc(info.width * info.height * 4);

    for (let pixel = 0; pixel < info.width * info.height; pixel++) {
      const delta = [0, 1, 2].map((i) => data[pixel * 3 + i] - ground[i]);
      const amount = delta.reduce((sum, value, i) => sum + value * axis[i], 0) / length;
      const distance = Math.hypot(...delta.map((value, i) => value - amount * axis[i]));
      const inLabel = pixel % info.width < 95 && pixel / info.width < 18;
      const isLabel = inLabel && (distance > 24 || name === 'never-sleep');
      output.set([...paint, isLabel ? 0 : Math.max(0, Math.min(1, amount)) * 255], pixel * 4);
    }
    await save(
      `getting-up/grafites-novos/freeform/${name}`,
      sharp(output, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({
        background: { r: paint[0], g: paint[1], b: paint[2], alpha: 0 },
        threshold: 40,
      }),
    );
  }

  for (const [index, name] of POSTERS.entries()) {
    await save(
      `getting-up/grafites-novos/freeform/${name}`,
      sharp(sheet).extract({ left: 5 + index * 300, top: 510, width: 285, height: 380 }),
    );
  }
}

async function importLocal() {
  for (const name of PIECES) {
    await save(
      `getting-up/grafites-novos/pecas/${name}`,
      sharp(join(GETTING_UP, 'Galeria/desenhos', `${name}.png`)),
    );
  }
  for (const name of ['lava', 'copacabana', 'procurado']) {
    await save(
      `getting-up/grafites-novos/${name}`,
      sharp(join(GETTING_UP, 'Galeria/no-jogo', `${name}.jpg`)),
    );
  }
  for (const name of ['murais', 'roll-ups', 'throw-ups', 'wildstyle']) {
    await save(
      `getting-up/grafites-novos/blackbook-${name}`,
      sharp(join(GETTING_UP, 'Galeria/blackbook', `${name}.jpg`)),
    );
  }
  for (const name of [
    'gary',
    'peanut',
    'mumia',
    'menu-gary',
    'menu-miss-peabody',
    'menu-pitbull',
  ]) {
    await save(`bully/menu-de-personagens/${name}`, sharp(join(BULLY, 'Galeria', `${name}.jpg`)));
  }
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
await importFreeform();
await importLocal();

const characters = await readCharacters();
await writeGenerated('media.generated.ts', 'MEDIA', manifest);
await writeGenerated('downloads.generated.ts', 'DOWNLOADS', await buildPackages());
await writeGenerated('games/bully/characters.generated.ts', 'CHARACTER_GROUPS', characters);

const total = characters.reduce((sum, group) => sum + group.characters.length, 0);
console.log(`${Object.keys(manifest).length} imagens e ${total} personagens importados.`);
