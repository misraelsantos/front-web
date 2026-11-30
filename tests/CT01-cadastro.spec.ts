
import { test, expect } from '@playwright/test';

test('CT01 - Cadastro com dados válidos', async ({ page }) => {

  // 1. Acessar a aplicação
  await page.goto('/');

  // 2. Localizar e destacar campo nome
  const nome = page.getByTestId('input-fullname');
  await nome.scrollIntoViewIfNeeded();
  await nome.fill('Maria Silva');

  // 3. Preencher e-mail
  const email = page.getByTestId('input-email');
  await email.scrollIntoViewIfNeeded();
  await email.fill('maria.silva.qa@example.com');

  // 4. Preencher senha
  const senha = page.getByTestId('input-password');
  await senha.scrollIntoViewIfNeeded();
  await senha.fill('Senha@123');

  // 5. Aceitar os termos
  const termos = page.getByTestId('check-terms');
  await termos.scrollIntoViewIfNeeded();
  await termos.check();

  // 6. Clicar em cadastrar
  const cadastrar = page.getByTestId('btn-register');
  await cadastrar.scrollIntoViewIfNeeded();
  await cadastrar.click();

  // 7. Validar mensagem de sucesso
const mensagemSucesso = page.getByTestId('form-success');

await mensagemSucesso.scrollIntoViewIfNeeded();

await expect(mensagemSucesso).toBeVisible({
  timeout: 3000
});

});
