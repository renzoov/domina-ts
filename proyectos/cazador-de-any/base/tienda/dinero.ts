export const euros = (centimos: number): string => `${(centimos / 100).toFixed(2)} €`;
