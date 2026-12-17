/** Montants en centimes, pour éviter les erreurs d'arrondi des nombres à virgule. */
export type Centimes = number;

export interface ResultatControle {
  /** Plafond mensuel hors charges : loyer de référence majoré × surface. */
  plafond: Centimes;
  loyer: Centimes;
  /** Positif = dépassement ; négatif = marge sous le plafond. */
  ecart: Centimes;
  conforme: boolean;
}

/**
 * RG-01 et US-02 : calcule le plafond légal d'un logement et l'écart avec le loyer saisi.
 * @param loyerReferenceMajoreM2 plafond en centimes par m² et par mois (ex. 3408 pour 34,08 €/m²)
 * @param surfaceM2 surface habitable en m²
 * @param loyerHorsCharges loyer saisi, hors charges, en centimes
 */
export function controlerLoyer(
  loyerReferenceMajoreM2: Centimes,
  surfaceM2: number,
  loyerHorsCharges: Centimes,
): ResultatControle {
  if (!(surfaceM2 > 0)) {
    throw new RangeError(`Surface invalide : ${surfaceM2}`);
  }

  const plafond = Math.round(loyerReferenceMajoreM2 * surfaceM2);
  const ecart = loyerHorsCharges - plafond;

  return { plafond, loyer: loyerHorsCharges, ecart, conforme: ecart <= 0 };
}