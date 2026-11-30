
import { test, expect } from '@playwright/test';

test.describe('CT04 - Ordenação da tabela de usuários', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CT04.1 - Ordenar usuários por nome crescente', async ({ page }) => {

    // 1. Localizar a tabela de usuários
    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();

    // 2. Localizar a coluna Nome
    const colunaNome = tabela.getByRole('columnheader', {
      name: /Name/
    });

    await colunaNome.scrollIntoViewIfNeeded();


    // 3. Clicar para ordenar
    await colunaNome.click();

    // 4. Capturar os nomes exibidos
    const nomes = await tabela
      .locator('tbody tr td:nth-child(2)')
      .allTextContents();

    // 5. Validar ordenação crescente
    const nomesOrdenados = [...nomes].sort((a, b) =>
      a.localeCompare(b)
    );

    expect(nomes).toEqual(nomesOrdenados);

  });

  test('CT04.2 - Ordenar usuários por nome decrescente', async ({ page }) => {

    // 1. Localizar a tabela de usuários
    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();


    // 2. Localizar a coluna Nome
    const colunaNome = tabela.getByRole('columnheader', {
      name: /Name/
    });

    // 3. Clicar duas vezes para inverter a ordenação
    await colunaNome.click();
    await colunaNome.click();

    // 4. Capturar os nomes exibidos
    const nomes = await tabela
      .locator('tbody tr td:nth-child(2)')
      .allTextContents();

    // 5. Validar ordenação decrescente
    const nomesOrdenados = [...nomes].sort((a, b) =>
      b.localeCompare(a)
    );

    expect(nomes).toEqual(nomesOrdenados);

  });

});

