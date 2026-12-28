export function heroHasLeftViewport(heroBottom: number | null, hasHashTarget: boolean): boolean {
  if (heroBottom == null) {
    return hasHashTarget;
  }

  return heroBottom <= 64;
}
