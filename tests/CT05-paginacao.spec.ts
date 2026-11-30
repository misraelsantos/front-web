
import { test, expect } from '@playwright/test';

test.describe('CT05 - Paginação da tabela de usuários', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CT05.1 - Validar primeira página da tabela', async ({ page }) => {

    // 1. Localizar tabela
    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();

    // 2. Validar os registros da primeira página
    await expect(tabela.getByText('Alice Johnson')).toBeVisible();
    await expect(tabela.getByText('Bob Smith')).toBeVisible();
    await expect(tabela.getByText('Charlie Brown')).toBeVisible();

    // 3. Validar indicador de paginação
    await expect(
      page.getByText('Showing 1-5 of 15 entries')
    ).toBeVisible();

  });

  test('CT05.2 - Navegar para a segunda página', async ({ page }) => {

    // 1. Localizar tabela
    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();

    // 2. Clicar na página 2
    const paginaDois = page.getByRole('button', {
      name: '2',
      exact: true
    });

    await paginaDois.scrollIntoViewIfNeeded();
    await paginaDois.click();

    // 3. Validar mudança da página
    await expect(
      page.getByText('Showing 6-10 of 15 entries')
    ).toBeVisible();

    // 4. Validar que o primeiro registro anterior não está mais visível
    await expect(tabela.getByText('Alice Johnson')).not.toBeVisible();

  });

  test('CT05.3 - Navegar para a terceira página', async ({ page }) => {

    // 1. Localizar tabela
    const tabela = page.getByRole('table').first();

    await tabela.scrollIntoViewIfNeeded();

    // 2. Navegar para página 3
    const paginaTres = page.getByRole('button', {
      name: '3',
      exact: true
    });

    await paginaTres.scrollIntoViewIfNeeded();
    await paginaTres.click();

    // 3. Validar indicador da terceira página
    await expect(
      page.getByText('Showing 11-15 of 15 entries')
    ).toBeVisible();

    // 4. Validar ausência dos registros da primeira página
    await expect(tabela.getByText('Alice Johnson')).not.toBeVisible();

  });

});
