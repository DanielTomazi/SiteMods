const OWNER = 'DanielTomazi/GamingMods';

export const REPOSITORY = {
  url: `https://github.com/${OWNER}`,
  folder: (path: string) => `https://github.com/${OWNER}/tree/main/${path}`,
} as const;
