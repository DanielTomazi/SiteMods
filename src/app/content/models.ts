import type { MEDIA } from './media.generated';

export type MediaKey = keyof typeof MEDIA;
export type ConsoleId = 'ps2';
export type GameSlug = 'getting-up' | 'harry-potter' | 'bully' | 'yu-gi-oh-gx';

/** Cada jogo tem um tema próprio em src/styles/_themes.scss. */
export type ThemeId = GameSlug | 'neutral';

export type PadShape = 'cross' | 'triangle' | 'square' | 'circle';

export interface Console {
  readonly id: ConsoleId;
  readonly name: string;
  readonly maker: string;
  readonly summary: string;
  readonly specs: readonly Fact[];
  readonly emulator: ExternalLink;
}

export interface Fact {
  readonly label: string;
  readonly value: string;
}

export interface ExternalLink {
  readonly label: string;
  readonly url: string;
}

export interface Shot {
  readonly media: MediaKey;
  readonly alt: string;
  readonly caption: string;
}

export interface ModSummary {
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly image: MediaKey;
  readonly download: Download;
}

/** Pacote publicado em public/downloads. */
export interface Download {
  readonly file: string;
  readonly bytes: number;
  readonly files: number;
  /** Dia da última mudança, no formato AAAA-MM-DD. */
  readonly updated: string;
}

export interface GameSummary {
  readonly slug: GameSlug;
  readonly title: string;
  readonly shortTitle: string;
  readonly console: ConsoleId;
  readonly year: number;
  readonly cover: MediaKey;
  readonly backdrop: MediaKey;
  readonly mods: readonly ModSummary[];
}

export interface GameDetails {
  readonly about: readonly string[];
  readonly facts: readonly Fact[];
  readonly screens: readonly Shot[];
  readonly screensNote?: string;
  readonly credits: readonly ExternalLink[];
  readonly rights: string;
  readonly repositoryPath: string;
}

export type Game = GameSummary & GameDetails;

export type TestStatus = 'passed' | 'partial' | 'untested' | 'unsupported';

export interface TestResult {
  readonly subject: string;
  readonly status: TestStatus;
  readonly detail: string;
}

export interface CommandField {
  readonly label: string;
  readonly value: string;
  /** Opção de linha de comando que antecede o valor. */
  readonly flag?: string;
  readonly extension?: '.iso' | '.exe';
}

export interface CommandTemplate {
  readonly script: string;
  readonly fields: readonly CommandField[];
}

export type InstallBlock =
  | { readonly kind: 'text'; readonly text: string }
  | { readonly kind: 'note'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] }
  | { readonly kind: 'code'; readonly label: string; readonly code: string }
  | { readonly kind: 'command'; readonly command: CommandTemplate };

export interface InstallStep {
  readonly title: string;
  readonly optional?: boolean;
  readonly blocks: readonly InstallBlock[];
}

export interface ControlHint {
  readonly buttons: readonly PadButtonName[];
  readonly action: string;
}

export type PadButtonName = PadShape | 'up' | 'down' | 'left' | 'right' | 'L1';

export type Showcase = 'graffiti' | 'characters' | 'areas';

export interface PictureItem {
  readonly id: string;
  readonly name: string;
  readonly description?: string;
  readonly media: MediaKey;
}

/** Itens que o mod acrescenta ao jogo, cada um com a sua imagem. */
export interface PictureCollection {
  readonly searchLabel: string;
  readonly groupLabel: string;
  readonly allLabel: string;
  readonly emptyText: string;
  readonly note?: string;
  /** Põe um fundo de parede atrás de desenhos com transparência. */
  readonly wall?: boolean;
  readonly groups: readonly { readonly name: string; readonly items: readonly PictureItem[] }[];
}

/** A mesma cena sem o mod e com ele. */
export interface Scene {
  readonly id: string;
  readonly name: string;
  readonly before: MediaKey;
  readonly after: MediaKey;
  readonly ratio: number;
}

/** Comparador de antes e depois, que ocupa o lugar das imagens no topo da página. */
export interface Comparison {
  readonly scenes: readonly Scene[];
  readonly note: string;
}

export interface ModDetails {
  /** Aba com a lista de itens que o mod acrescenta. */
  readonly showcase?: Showcase;
  readonly comparison?: Comparison;
  readonly description: readonly string[];
  readonly runsOn: string;
  /** Espaço livre necessário para instalar. */
  readonly space: string;
  readonly gallery: readonly Shot[];
  /** Imagens de conjunto, mostradas depois da descrição. */
  readonly overview?: {
    readonly title: string;
    readonly note: string;
    readonly shots: readonly Shot[];
  };
  readonly requirements: readonly string[];
  readonly tests: readonly TestResult[];
  readonly iso: {
    readonly region: 'Americana' | 'Europeia';
    readonly serial: string;
    readonly sha256: string;
    /** Outra ISO que o mod também aceita. */
    readonly note?: string;
  };
  readonly steps: readonly InstallStep[];
  readonly controls?: readonly ControlHint[];
  readonly notes?: { readonly title: string; readonly items: readonly string[] };
  readonly problems: readonly { readonly question: string; readonly answer: string }[];
  readonly uninstall: string;
  readonly files: readonly { readonly path: string; readonly description: string }[];
  readonly repositoryPath: string;
}

export type Mod = ModSummary & ModDetails;
