import { Pipe, PipeTransform } from '@angular/core';

const NUMBER = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

@Pipe({ name: 'fileSize' })
export class FileSizePipe implements PipeTransform {
  transform(bytes: number): string {
    return bytes < 1e6 ? `${Math.round(bytes / 1e3)} KB` : `${NUMBER.format(bytes / 1e6)} MB`;
  }
}
