/**
 * Regressão 2026-12-21 (AUD-02/A149): em 320px .hero-text ia de 49 a
 * 365px (overflow 45) porque a coluna da grade não encolhia abaixo do
 * segmented control. Coluna encolhe, segmented quebra, respiro menor.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/index.css', 'utf8');
describe('overflow 320px do hero', () => {
  it('colunas do hero e dos cards encolhem', () => {
    expect(css).toContain('.hero > * { min-width: 0; }');
    expect(css).toContain('main > *, .card-head > *, .scene-head > * { min-width: 0; }');
  });
  it('segmented control quebra dentro do hero', () => {
    expect(css).toContain('.seg { flex-wrap: wrap; max-width: 100%; }');
  });
  it('celular estreito reduz respiro lateral', () => {
    expect(css).toMatch(/@media \(max-width: 480px\) \{[\s\S]*\.hero \{ padding: 20px 16px/);
  });
});
