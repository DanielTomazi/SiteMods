import type { MediaKey } from '../../models';
import { PIECE_GROUPS } from './pieces.generated';

export interface Piece {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly media: MediaKey;
}

export interface PieceStyle {
  readonly name: string;
  readonly pieces: readonly Piece[];
}

export const PIECE_STYLES: readonly PieceStyle[] = PIECE_GROUPS.map(({ name, pieces }) => ({
  name,
  pieces: pieces.map((piece) => ({
    ...piece,
    media: `getting-up/grafites-novos/pecas/${piece.id}` as const,
  })),
}));
