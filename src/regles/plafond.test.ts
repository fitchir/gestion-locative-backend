import { controlerLoyer } from './plafond';

// RG-01 : plafond mensuel = loyer de référence majoré (€/m²) * surface.
// Les montants sont en centimes pour éviter les erreurs d'arrondi.
describe('controlerLoyer (RG-01, US-02)', () => {
  it('calcule le plafond et signale un dépassement avec son écart', () => {
    // 34,08 €/m² × 30 m² = 1022,40 € ; loyer de 1200 € -> 177,60 € de trop
    const resultat = controlerLoyer(3408, 30, 120000);

    expect(resultat).toEqual({
      plafond: 102240,
      loyer: 120000,
      ecart: 17760,
      conforme: false,
    });
  });

  it('accepte un loyer exactement égal au plafond', () => {
    expect(controlerLoyer(3408, 30, 102240).conforme).toBe(true);
  });

  it('arrondit le plafond au centime pour une surface décimale', () => {
    // 28,57 €/m² × 22,5 m² = 642,825 € → 642,83 €
    expect(controlerLoyer(2857, 22.5, 60000).plafond).toBe(64283);
  });

  it('refuse une surface nulle ou négative', () => {
    expect(() => controlerLoyer(3408, 0, 100000)).toThrow(RangeError);
  });
});