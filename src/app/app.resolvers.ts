import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
import { loadGame, loadMod } from '@content/catalog';
import { CONSOLES } from '@content/consoles';
import type { Console, ConsoleId, Game, Mod } from '@content/models';

function notFound(router: Router): RedirectCommand {
  return new RedirectCommand(router.parseUrl('/nao-encontrado'), { skipLocationChange: true });
}

const param = (route: ActivatedRouteSnapshot, name: string) => route.paramMap.get(name) ?? '';

export const gameResolver: ResolveFn<Game> = async (route) => {
  const router = inject(Router);
  return (await loadGame(param(route, 'gameSlug'))) ?? notFound(router);
};

export const modResolver: ResolveFn<Mod> = async (route) => {
  const router = inject(Router);
  return (await loadMod(param(route, 'gameSlug'), param(route, 'modSlug'))) ?? notFound(router);
};

export const consoleResolver: ResolveFn<Console> = (route) => {
  const id = param(route, 'consoleId');
  return id in CONSOLES ? CONSOLES[id as ConsoleId] : notFound(inject(Router));
};
