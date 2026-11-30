
import { test, expect } from '@playwright/test';

test.describe('CT08 - Validação em resolução mobile', () => {

  test('CT08.1 - Acessar aplicação em dispositivo mobile', async ({ page }) => {

    await page.setViewportSize({
      width: 390,
      height: 844
    });

    await page.goto('/');

    // Validar se a aplicação carregou
    await expect(page.getByRole('heading').first()).toBeVisible();

    // Validar formulário
    const nome = page.getByTestId('input-fullname');
    await nome.scrollIntoViewIfNeeded();
    await expect(nome).toBeVisible();

    // Validar campo de e-mail
    const email = page.getByTestId('input-email');
    await email.scrollIntoViewIfNeeded();
    await expect(email).toBeVisible();

    // Validar botão de cadastro
    const cadastrar = page.getByTestId('btn-register');
    await cadastrar.scrollIntoViewIfNeeded();
    await expect(cadastrar).toBeVisible();

    // Validar tabela de usuários
    const tabela = page.getByRole('table').first();
    await tabela.scrollIntoViewIfNeeded();
    await expect(tabela).toBeVisible();

  });

});
