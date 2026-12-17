import { describe, expect, it } from 'vitest';
import { fileSlug } from './download';

describe('fileSlug', () => {
  it('spells out Danish and German letters instead of dropping them', () => {
    expect(fileSlug('BESTSELLER Rømerhus Aarhus · sæt A (→ Salling)')).toBe(
      'bestseller-roemerhus-aarhus-saet-a-salling',
    );
    expect(fileSlug('Straße Ålborg')).toBe('strasse-aalborg');
  });

  it('strips accents and punctuation', () => {
    expect(fileSlug('MÄNNERMODE BRUNS')).toBe('mannermode-bruns');
    expect(fileSlug('Leffers GmbH & Co. KG, Fil. 01  Oldenburg')).toBe('leffers-gmbh-co-kg-fil-01-oldenburg');
  });
});
