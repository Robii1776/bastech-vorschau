/** Strukturierte Daten einbetten; "<" wird maskiert, damit kein Wert das Script-Tag schliessen kann */
export function ldJson(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
