/// <reference lib="webworker" />
import { Sha256 } from '../../../shared/crypto/sha256';
import type { HashMessage } from './hash-messages';

const CHUNK = 8 * 1024 * 1024;

const send = (message: HashMessage) => postMessage(message);

addEventListener('message', async ({ data: file }: MessageEvent<File>) => {
  try {
    const hash = new Sha256();
    for (let offset = 0; offset < file.size; offset += CHUNK) {
      hash.update(new Uint8Array(await file.slice(offset, offset + CHUNK).arrayBuffer()));
      send({ kind: 'progress', ratio: Math.min(1, (offset + CHUNK) / file.size) });
    }
    send({ kind: 'done', hash: hash.digest() });
  } catch {
    send({ kind: 'error' });
  }
});
