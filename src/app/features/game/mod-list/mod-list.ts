import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ModSummary } from '@content/models';
import { FileSizePipe } from '@shared/text/file-size.pipe';
import { Icon } from '@shared/ui/icon/icon';
import { Media } from '@shared/ui/media/media';

@Component({
  selector: 'gm-mod-list',
  imports: [FileSizePipe, Icon, Media, RouterLink],
  template: `
    <ul>
      @for (mod of mods(); track mod.slug) {
        <li>
          <gm-media [key]="mod.image" alt="" sizes="(max-width: 700px) 100vw, 340px" />
          <div>
            <h3>
              <a [routerLink]="['/jogos', gameSlug(), mod.slug]">{{ mod.name }}</a>
            </h3>
            <p>{{ mod.summary }}</p>
            <div class="actions">
              <a class="button is-primary" [href]="'downloads/' + mod.download.file" download>
                <gm-icon name="download" /> Baixar
                <span class="visually-hidden">{{ mod.name }}</span>
              </a>
              <span>ZIP, {{ mod.download.bytes | fileSize }}</span>
            </div>
          </div>
        </li>
      } @empty {
        <li class="empty">Ainda não há mods para este jogo.</li>
      }
    </ul>
  `,
  styleUrl: './mod-list.scss',
})
export class ModList {
  readonly gameSlug = input.required<string>();
  readonly mods = input.required<readonly ModSummary[]>();
}
