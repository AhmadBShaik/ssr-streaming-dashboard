export function waitRandomDelay() {
  const delay = Math.floor(Math.random() * (10_000 - 2_000 + 1)) + 2_000;
  return new Promise((resolve) => setTimeout(resolve, delay));
}