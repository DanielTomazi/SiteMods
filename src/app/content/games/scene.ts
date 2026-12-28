import { MEDIA } from '../media.generated';
import type { MediaKey, Scene } from '../models';

type SceneKey = MediaKey extends infer Key
  ? Key extends `${infer Name}-depois`
    ? Name
    : never
  : never;

/** Junta as duas imagens de uma cena, salvas pelo importador com os finais -antes e -depois. */
export function scene(key: SceneKey, name: string): Scene {
  const after = `${key}-depois` as MediaKey;
  const { width, height } = MEDIA[after];
  return { id: key, name, before: `${key}-antes` as MediaKey, after, ratio: width / height };
}
