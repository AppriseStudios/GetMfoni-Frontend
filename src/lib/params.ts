export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** First value of a query parameter. */
export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/** A positive whole number, or null. */
export function idParam(value: string | string[] | undefined) {
  const id = Number(firstParam(value));
  return Number.isInteger(id) && id > 0 ? id : null;
}
