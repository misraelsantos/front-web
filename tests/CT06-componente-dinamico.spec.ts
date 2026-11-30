
import { test, expect } from '@playwright/test';

test.describe('CT06 - Componente dinâmico e assíncrono', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CT06.1 - Carregar opções de forma assíncrona', async ({ page }) => {

    // 1. Localizar o botão de carregamento
    const botaoCarregar = page.getByRole('button', {
      name: 'Load Options'
    });

    await botaoCarregar.scrollIntoViewIfNeeded();

    // 2. Localizar o campo de seleção
    const categoria = page.getByLabel('Select Category');

    await categoria.scrollIntoViewIfNeeded();

    // 3. Acionar o carregamento das opções
    await botaoCarregar.click();

    // 4. Aguardar a primeira opção dinâmica aparecer
    const primeiraOpcao = categoria.locator('option').nth(1);

    await expect(primeiraOpcao).toBeAttached({
      timeout: 10000
    });

    // 5. Validar que a opção foi carregada
    const textoOpcao = await primeiraOpcao.textContent();

    expect(textoOpcao?.trim()).not.toBe('');

    // 6. Selecionar a opção carregada
    await categoria.selectOption({ index: 1 });

    // 7. Validar que uma opção foi selecionada
    const indiceSelecionado = await categoria.evaluate(
      (element) => (element as HTMLSelectElement).selectedIndex
    );

    expect(indiceSelecionado).toBeGreaterThan(0);

  });

});
