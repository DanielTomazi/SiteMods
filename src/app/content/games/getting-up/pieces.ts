import type { MediaKey } from '../../models';

export interface Piece {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly media: MediaKey;
}

export interface PieceStyle {
  readonly id: string;
  readonly name: string;
  readonly pieces: readonly Piece[];
}

type PieceId =
  Extract<
    MediaKey,
    `getting-up/grafites-novos/pecas/${string}`
  > extends `getting-up/grafites-novos/pecas/${infer Id}`
    ? Id
    : never;

const piece = (id: PieceId, name: string, description: string): Piece => ({
  id,
  name,
  description,
  media: `getting-up/grafites-novos/pecas/${id}`,
});

type FreeformId =
  Extract<
    MediaKey,
    `getting-up/grafites-novos/freeform/${string}`
  > extends `getting-up/grafites-novos/freeform/${infer Id}`
    ? Id
    : never;

const freeform = (id: FreeformId, name: string, description: string): Piece => ({
  id,
  name,
  description,
  media: `getting-up/grafites-novos/freeform/${id}`,
});

export const PIECE_STYLES: readonly PieceStyle[] = [
  {
    id: 'wildstyle',
    name: 'Wildstyle',
    pieces: [
      piece('wildstyle-copacabana', 'Copacabana', 'As ondas do calçadão com as cores do Brasil'),
      piece('wildstyle-setas', 'Setas', 'Letras turquesa com setas sobre laranja'),
      piece('wildstyle-lava', 'Lava', 'Pedra rachada em meio ao fogo'),
      piece('wildstyle-selva', 'Selva', 'Letras quentes entre folhas e flores'),
      piece('wildstyle-neon', 'Neon', 'Circuitos sobre um pôr do sol retrô'),
      piece('wildstyle-free-cristal', 'FREE de cristal', 'Letras facetadas como pedras preciosas'),
    ],
  },
  {
    id: 'throw-ups',
    name: 'Throw-ups',
    pieces: [
      piece('throw-up-chiclete', 'Chiclete', 'Letras-bolha rosa e laranja sobre uma nuvem azul'),
      piece('throw-up-sfc-cromado', 'SFC cromado', 'A sigla SFC em metal com reflexo de horizonte'),
      piece('throw-up-gosma', 'Gosma', 'Letras de gosma verde com olhos e dentes'),
      piece('throw-up-rosquinha', 'Rosquinha', 'Cobertura colorida com granulado'),
      piece('throw-up-gelo', 'Gelo', 'Letras congeladas com neve e pingentes'),
      piece('throw-up-free-baloes', 'FREE em balões', 'Balões metalizados presos por barbantes'),
      piece(
        'throw-up-palmeiras',
        'O Palmeiras não tem Mundial',
        'Provocação de futebol com um porquinho e a vitrine vazia',
      ),
    ],
  },
  {
    id: 'murais',
    name: 'Murais',
    pieces: [
      piece('mural-metro-dragao', 'Metrô-dragão', 'Um trem que virou dragão e cospe arco-íris'),
      piece('mural-astronauta', 'Astronauta', 'Pintando a galáxia a partir da lua'),
      piece('mural-gorila-rei', 'Gorila rei', 'De coroa e fones, no lugar da letra A'),
      piece('mural-onca', 'Onça-pintada', 'Rugindo entre folhas e flores'),
      piece('mural-baleia', 'Baleia', 'Voando sobre a cidade com uma constelação no corpo'),
      piece('mural-robo-boombox', 'Robô boombox', 'Um rádio gigante no meio dos prédios'),
    ],
  },
  {
    id: 'roll-ups',
    name: 'Roll-ups',
    pieces: [
      piece('roll-up-monstrinhos', 'Monstrinhos', 'Dois curiosos espiando por cima das letras'),
      piece('roll-up-still-free', 'STILL FREE', 'Uma corrente se partindo entre as palavras'),
      piece(
        'roll-up-a-rua-e-nossa',
        'A RUA É NOSSA',
        'Letras brancas em vermelho, com falhas de rolo',
      ),
      piece('roll-up-lata', 'Lata gigante', 'Uma lata de spray deitada, escorrendo tinta'),
    ],
  },
  {
    id: 'lambe-lambes',
    name: 'Lambe-lambes',
    pieces: [
      piece('lambe-lambe-procurado', 'WANTED TRANE', 'Cartaz de procurado: "por pintar a verdade"'),
      piece('lambe-lambe-make-noise', 'MAKE NOISE', 'Megafone em vermelho, preto e creme'),
      piece('lambe-lambe-pombo-general', 'OWN THE SKY', 'Um pombo general cheio de medalhas'),
      piece('lambe-lambe-turn-it-off', 'TURN IT OFF', 'Um engravatado com cabeça de TV'),
    ],
  },
  {
    id: 'freeform',
    name: 'Freeform',
    pieces: [
      freeform('lata-rei', 'Lata rei', 'Spray com cor de exemplo'),
      freeform('caveira-coroada', 'Caveira coroada', 'Spray com cor de exemplo'),
      freeform('assinatura-coroa', 'Assinatura com coroa', 'Spray com cor de exemplo'),
      freeform('polvo', 'Polvo', 'Spray com cor de exemplo'),
      freeform('never-sleep', 'NEVER SLEEP', 'Spray com cor de exemplo'),
      freeform('assinatura-riscada', 'Assinatura riscada', 'Spray com cor de exemplo'),
      freeform('boombox', 'Boombox', 'Spray com cor de exemplo'),
      freeform('disco-voador', 'Disco voador', 'Spray com cor de exemplo'),
      freeform('king-can', 'KING CAN', 'Pôster'),
      freeform('they-watch', 'THEY WATCH, WE PAINT', 'Pôster'),
      freeform('last-train', 'LAST TRAIN', 'Pôster'),
      freeform('paint-never-dies', 'PAINT NEVER DIES', 'Pôster'),
    ],
  },
];
