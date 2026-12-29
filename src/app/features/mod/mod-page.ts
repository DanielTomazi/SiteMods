import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CONSOLES } from '@content/consoles';
import { GRAFFITI } from '@content/games/getting-up/pieces';
import { AREAS } from '@content/games/yu-gi-oh-gx/areas';
import type { Game, Mod } from '@content/models';
import { REPOSITORY } from '@content/repository';
import { definePage } from '@core/seo/page-meta';
import { FileSizePipe } from '@shared/text/file-size.pipe';
import { Backdrop } from '@shared/ui/backdrop/backdrop';
import { Breadcrumb } from '@shared/ui/breadcrumb/breadcrumb';
import { Gallery } from '@shared/ui/gallery/gallery';
import { Icon } from '@shared/ui/icon/icon';
import { MediaViewer } from '@shared/ui/media-viewer/media-viewer';
import { PadButton } from '@shared/ui/pad-button/pad-button';
import { RichText } from '@shared/ui/rich-text/rich-text';
import { CharacterList } from './character-list/character-list';
import { InstallGuide } from './install-guide/install-guide';
import { IsoChecker } from './iso-checker/iso-checker';
import { type ModTab, tabsFor } from './mod-tabs';
import { PictureCatalog } from './picture-catalog/picture-catalog';
import { ProblemList } from './problem-list/problem-list';
import { SceneComparison } from './scene-comparison/scene-comparison';
import { TestResults } from './test-results/test-results';

@Component({
  selector: 'gm-mod-page',
  imports: [
    Backdrop,
    Breadcrumb,
    CharacterList,
    DatePipe,
    FileSizePipe,
    Gallery,
    Icon,
    InstallGuide,
    IsoChecker,
    MediaViewer,
    PadButton,
    PictureCatalog,
    ProblemList,
    RichText,
    RouterLink,
    SceneComparison,
    Tab,
    TabContent,
    TabList,
    TabPanel,
    Tabs,
    TestResults,
  ],
  templateUrl: './mod-page.html',
  styleUrl: './mod-page.scss',
})
export class ModPage {
  readonly game = input.required<Game>();
  readonly mod = input.required<Mod>();
  /** Aba aberta e texto da lista, vindos do endereço: ?aba=personagens&busca=gary */
  readonly aba = input<string>();
  readonly busca = input<string>();

  private readonly router = inject(Router);
  protected readonly repository = REPOSITORY;
  protected readonly graffiti = GRAFFITI;
  protected readonly areas = AREAS;

  protected readonly tabs = computed(() => tabsFor(this.mod().showcase));
  protected readonly tab = computed<ModTab>(
    () => this.tabs().find(({ id }) => id === this.aba())?.id ?? 'descricao',
  );
  protected readonly crumbs = computed(() => {
    const { slug, shortTitle, console } = this.game();
    return [
      { label: 'Biblioteca', path: '/' },
      { label: CONSOLES[console].name, path: `/consoles/${console}` },
      { label: shortTitle, path: `/jogos/${slug}` },
    ];
  });

  constructor() {
    definePage(() => ({
      title: `${this.mod().name}, mod de ${this.game().shortTitle}`,
      description: this.mod().summary,
      theme: this.game().slug,
      image: this.mod().image,
    }));
  }

  protected openTab(tab: string | undefined): void {
    if (!tab || tab === this.tab()) return;
    void this.router.navigate([], {
      queryParams: tab === 'descricao' ? {} : { aba: tab },
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
