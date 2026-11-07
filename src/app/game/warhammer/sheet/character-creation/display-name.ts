type Entry = { name: string; specialization: string | null; anySpecialization: boolean };

/** e.g. "Mischia (Base)", "Lingua (qualsiasi)", "Atletica". */
export function displayName(entry: Entry): string {
  if (entry.anySpecialization) return `${entry.name} (qualsiasi)`;
  return entry.specialization ? `${entry.name} (${entry.specialization})` : entry.name;
}

/** Fixed entries plus "X o Y" alternatives, as display names. */
export function displayNames(fixed: Entry[], choices: { options: Entry[] }[] = []): string[] {
  return [
    ...fixed.map(displayName),
    ...choices.map((choice) => choice.options.map(displayName).join(' o ')),
  ];
}
