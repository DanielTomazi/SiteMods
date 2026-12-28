import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { CommandTemplate } from '@content/models';
import { buildCommand, cleanPath } from './build-command';
import { CommandBuilder } from './command-builder';

const TEMPLATE: CommandTemplate = {
  script: 'aplicar_mod.py',
  fields: [
    { label: 'Original', value: 'C:\\a.iso', extension: '.iso' },
    { label: 'Nova', value: 'C:\\b.iso', extension: '.iso' },
    { label: 'Ferramenta', value: 'C:\\t.exe', flag: '--tool', extension: '.exe' },
  ],
};

describe('buildCommand', () => {
  it('põe aspas nos caminhos e as opções na frente', () => {
    expect(buildCommand(TEMPLATE, ['C:\\meu jogo.iso', 'b.iso', 't.exe'])).toBe(
      'python aplicar_mod.py "C:\\meu jogo.iso" "b.iso" --tool "t.exe"',
    );
  });

  it('aceita o formato de "Copiar como caminho" do Windows', () => {
    expect(cleanPath(' "C:\\a.iso" ')).toBe('C:\\a.iso');
  });
});

describe('CommandBuilder', () => {
  let fixture: ComponentFixture<CommandBuilder>;
  let element: HTMLElement;

  const type = async (index: number, value: string) => {
    const field = element.querySelectorAll('input')[index];
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(CommandBuilder);
    fixture.componentRef.setInput('template', TEMPLATE);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('atualiza o comando enquanto a pessoa digita', async () => {
    await type(0, 'D:\\Bully.iso');
    expect(element.querySelector('pre')?.textContent).toContain('"D:\\Bully.iso"');
    expect(element.querySelector('gm-copy-button')).not.toBeNull();
  });

  it('não deixa copiar com caminho vazio', async () => {
    await type(0, '');
    expect(element.textContent).toContain('Preencha este caminho.');
    expect(element.querySelector('gm-copy-button')).toBeNull();
  });

  it('avisa quando a nova ISO tem o mesmo nome da original', async () => {
    await type(1, 'c:\\A.ISO');
    expect(element.textContent).toContain('A nova ISO precisa ter outro nome.');
    expect(element.querySelector('gm-copy-button')).toBeNull();
  });
});
