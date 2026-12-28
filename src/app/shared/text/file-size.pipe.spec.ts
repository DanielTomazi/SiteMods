import { FileSizePipe } from './file-size.pipe';

describe('FileSizePipe', () => {
  const pipe = new FileSizePipe();

  it('escolhe a unidade e usa vírgula', () => {
    expect(pipe.transform(672_503)).toBe('673 KB');
    expect(pipe.transform(5_128_762)).toBe('5,1 MB');
  });
});
