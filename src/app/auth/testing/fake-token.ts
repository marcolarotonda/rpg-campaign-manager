/** Unsigned JWT with the given payload, for tests: the client never verifies the signature. */
export function fakeToken(claims: Record<string, unknown>): string {
  const payload = btoa(JSON.stringify(claims)).replace(/\+/g, '-').replace(/\//g, '_');
  return `header.${payload}.signature`;
}
