
import { test, expect } from '@playwright/test';

test.describe('CT03 - Ordenação e busca na tabela', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CT03.1 - Validar exibição dos registros', async ({ page }) => {

    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();


    await expect(tabela).toBeVisible();

    await expect(tabela.getByText('Alice Johnson')).toBeVisible();
    await expect(tabela.getByText('Bob Smith')).toBeVisible();
    await expect(tabela.getByText('Charlie Brown')).toBeVisible();
    await expect(tabela.getByText('Diana Prince')).toBeVisible();
    await expect(tabela.getByText('Ethan Hunt')).toBeVisible();

    await expect(page.getByText('Showing 1-5 of 15 entries'))
      .toBeVisible();

  });

  test('CT03.2 - Buscar usuário pelo nome', async ({ page }) => {

    const campoBusca = page.getByRole('textbox', {
      name: 'Search users...'
    });

    await campoBusca.scrollIntoViewIfNeeded();
    await campoBusca.highlight();
    await campoBusca.fill('Alice Johnson');

    const tabela = page.getByRole('table').first();

    await expect(tabela.getByText('Alice Johnson')).toBeVisible();
    await expect(tabela.getByText('Bob Smith')).not.toBeVisible();

  });

});
