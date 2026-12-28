import { Component } from '@angular/core';
import { REPOSITORY } from '@content/repository';
import { definePage } from '@core/seo/page-meta';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'gm-about-page',
  imports: [Icon],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  protected readonly repository = REPOSITORY;

  constructor() {
    definePage(() => ({
      title: 'Sobre',
      description: 'O que é o GamingMods, o que vem em cada mod e o que não está no site.',
    }));
  }
}
