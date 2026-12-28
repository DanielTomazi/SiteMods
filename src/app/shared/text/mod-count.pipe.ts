import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'modCount' })
export class ModCountPipe implements PipeTransform {
  transform(count: number): string {
    if (count === 0) return 'Nenhum mod ainda';
    return count === 1 ? '1 mod' : `${count} mods`;
  }
}
