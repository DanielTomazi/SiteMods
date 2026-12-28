import type { Routes } from '@angular/router';
import { consoleResolver, gameResolver, modResolver } from './app.resolvers';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('@features/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'jogos',
    pathMatch: 'full',
    redirectTo: '',
  },
  {
    path: 'jogos/:gameSlug',
    resolve: { game: gameResolver },
    loadComponent: () => import('@features/game/game-page').then((m) => m.GamePage),
  },
  {
    path: 'jogos/:gameSlug/:modSlug',
    resolve: { game: gameResolver, mod: modResolver },
    loadComponent: () => import('@features/mod/mod-page').then((m) => m.ModPage),
  },
  {
    path: 'consoles/:consoleId',
    resolve: { console: consoleResolver },
    loadComponent: () => import('@features/console/console-page').then((m) => m.ConsolePage),
  },
  {
    path: 'sobre',
    loadComponent: () => import('@features/about/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'nao-encontrado',
    loadComponent: () => import('@features/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
  {
    path: '**',
    loadComponent: () => import('@features/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];
