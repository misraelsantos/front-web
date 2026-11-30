
import { test, expect } from '@playwright/test';

test('CT02 - Cadastro com dados obrigatórios inválidos', async ({ page }) => {

  // 1. Acessar a aplicação
  await page.goto('/');

  // 2. Localizar botão cadastrar
  const cadastrar = page.getByTestId('btn-register');

  await cadastrar.scrollIntoViewIfNeeded();
  await cadastrar.click();

  // 3. Validar nome obrigatório
  const nome = page.getByTestId('input-fullname');

  await nome.scrollIntoViewIfNeeded();

  const nomeInvalido = await nome.evaluate(
    element => !(element as HTMLInputElement).checkValidity()
  );

  expect(nomeInvalido).toBe(true);

  // 4. Validar e-mail obrigatório
  const email = page.getByTestId('input-email');

  await email.scrollIntoViewIfNeeded();

  const emailInvalido = await email.evaluate(
    element => !(element as HTMLInputElement).checkValidity()
  );

  expect(emailInvalido).toBe(true);

  // 5. Validar senha obrigatória
  const senha = page.getByTestId('input-password');

  await senha.scrollIntoViewIfNeeded();

  const senhaInvalida = await senha.evaluate(
    element => !(element as HTMLInputElement).checkValidity()
  );

  expect(senhaInvalida).toBe(true);

  // 6. Validar que o cadastro não foi realizado
  await expect(page.getByTestId('form-success'))
    .not.toBeVisible();

});
