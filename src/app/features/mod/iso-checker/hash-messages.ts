export type HashMessage =
  | { readonly kind: 'progress'; readonly ratio: number }
  | { readonly kind: 'done'; readonly hash: string }
  | { readonly kind: 'error' };
