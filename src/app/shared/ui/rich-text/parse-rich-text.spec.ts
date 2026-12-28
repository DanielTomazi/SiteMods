import { parseRichText } from './parse-rich-text';

describe('parseRichText', () => {
  it('separa negrito, código e links', () => {
    expect(parseRichText('Rode `cmd` com **cuidado** em [site](https://a.b).')).toEqual([
      { kind: 'text', text: 'Rode ' },
      { kind: 'code', text: 'cmd' },
      { kind: 'text', text: ' com ' },
      { kind: 'strong', text: 'cuidado' },
      { kind: 'text', text: ' em ' },
      { kind: 'link', text: 'site', url: 'https://a.b' },
      { kind: 'text', text: '.' },
    ]);
  });

  it('não transforma endereços inseguros em links', () => {
    expect(parseRichText('[x](javascript:alert(1))')).toEqual([
      { kind: 'text', text: '[x](javascript:alert(1))' },
    ]);
  });
});
