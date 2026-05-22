export function safeParse(body) {
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}
