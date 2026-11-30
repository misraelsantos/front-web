
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('CT07 - Validação de acessibilidade', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CT07.1 - Verificar navegação por teclado', async ({ page }) => {

    // 1. Acessar o primeiro elemento interativo
    await page.keyboard.press('Tab');

    // 2. Validar se existe um elemento focado
    const elementoFocado = page.locator(':focus');

    await expect(elementoFocado).toBeVisible();

    // 3. Validar se o elemento possui identificação acessível
    const possuiIdentificacao = await elementoFocado.evaluate((element) => {
      const ariaLabel = element.getAttribute('aria-label');
      const texto = element.textContent?.trim();
      const titulo = element.getAttribute('title');

      return Boolean(
        ariaLabel ||
        texto ||
        titulo ||
        element.getAttribute('aria-labelledby') ||
        (element instanceof HTMLInputElement && element.labels?.length)
      );
    });

    expect(possuiIdentificacao).toBe(true);

  });

});
