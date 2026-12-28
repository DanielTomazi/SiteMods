import { createHash, randomBytes } from 'node:crypto';
import { Sha256 } from './sha256';

const reference = (data: Uint8Array) => createHash('sha256').update(data).digest('hex');

describe('Sha256', () => {
  it.each([0, 1, 55, 56, 63, 64, 65, 119, 120, 128, 1000])('confere com %i bytes', (size) => {
    const data = new Uint8Array(randomBytes(size));
    expect(new Sha256().update(data).digest()).toBe(reference(data));
  });

  it('dá o mesmo resultado quando os dados chegam em partes', () => {
    const data = new Uint8Array(randomBytes(5000));
    const hash = new Sha256();
    let offset = 0;
    for (const size of [1, 62, 1, 64, 100, 700, 5000]) {
      hash.update(data.subarray(offset, offset + size));
      offset += size;
    }
    expect(hash.digest()).toBe(reference(data));
  });
});
