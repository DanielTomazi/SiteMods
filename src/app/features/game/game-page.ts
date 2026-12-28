import { Component, computed, input } from '@angular/core';
import { CONSOLES } from '@content/consoles';
import type { Game } from '@content/models';
import { REPOSITORY } from '@content/repository';
import { definePage } from '@core/seo/page-meta';
import { Backdrop } from '@shared/ui/backdrop/backdrop';
import { Breadcrumb } from '@shared/ui/breadcrumb/breadcrumb';
import { Cover } from '@shared/ui/cover/cover';
import { Gallery } from '@shared/ui/gallery/gallery';
import { Icon } from '@shared/ui/icon/icon';
import { ModList } from './mod-list/mod-list';

@Component({
  selector: 'gm-game-page',
  imports: [Backdrop, Breadcrumb, Cover, Gallery, Icon, ModList],
  templateUrl: './game-page.html',
  styleUrl: './game-page.scss',
})
export class GamePage {
  readonly game = input.required<Game>();

  protected readonly repository = REPOSITORY;
  protected readonly console = computed(() => CONSOLES[this.game().console]);
  protected readonly crumbs = computed(() => [
    { label: 'Biblioteca', path: '/' },
    { label: this.console().name, path: `/consoles/${this.console().id}` },
  ]);

  constructor() {
    definePage(() => ({
      title: this.game().title,
      description: `Mods para ${this.game().title}, de ${this.console().name}.`,
      theme: this.game().slug,
      image: this.game().backdrop,
    }));
  }
}
