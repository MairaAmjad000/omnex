/** Lower-case, strip accents/punctuation: the normalisation used by catalogue search. */
export const normalizeText = (s: string): string =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

export const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
