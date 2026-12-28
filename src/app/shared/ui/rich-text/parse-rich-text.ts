export type RichTextPart =
  | { readonly kind: 'text' | 'strong' | 'code'; readonly text: string }
  | { readonly kind: 'link'; readonly text: string; readonly url: string };

const TOKEN = /\*\*(.+?)\*\*|`(.+?)`|\[(.+?)\]\((https:\/\/[^)]+)\)/g;

export function parseRichText(source: string): RichTextPart[] {
  const parts: RichTextPart[] = [];
  let cursor = 0;

  for (const match of source.matchAll(TOKEN)) {
    const [token, strong, code, label, url] = match;
    if (match.index > cursor) parts.push({ kind: 'text', text: source.slice(cursor, match.index) });
    if (strong) parts.push({ kind: 'strong', text: strong });
    else if (code) parts.push({ kind: 'code', text: code });
    else parts.push({ kind: 'link', text: label, url });
    cursor = match.index + token.length;
  }

  if (cursor < source.length) parts.push({ kind: 'text', text: source.slice(cursor) });
  return parts;
}
