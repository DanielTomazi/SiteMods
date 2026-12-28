import { TestBed } from '@angular/core/testing';
import { CharacterList } from './character-list';

describe('CharacterList', () => {
  async function render(query: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(CharacterList);
    fixture.componentRef.setInput('query', query);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('mostra todos os personagens sem filtro', async () => {
    const element = await render('');
    expect(element.querySelectorAll('li')).toHaveLength(234);
    expect(element.querySelectorAll('section')).toHaveLength(17);
  });

  it('começa com o filtro que veio do endereço', async () => {
    const element = await render('peabody');
    expect(element.querySelector('li')?.textContent).toContain('Miss Peabody');
    expect(element.querySelector('[role=status]')?.textContent).toContain('personage');
  });

  it('avisa quando nada combina', async () => {
    expect((await render('zzz')).textContent).toContain('Nenhum personagem com esse nome.');
  });
});
