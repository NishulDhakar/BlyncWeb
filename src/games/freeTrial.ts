/**
 * Games signed-in non-Pro users can play for free. Gives visitors a taste of
 * the product before they are asked to pay. Keep this list short.
 *
 * Read by the /play layout (to skip the paywall) and by the landing page and
 * game hub (to label the game "Free to try").
 */
export const FREE_TRIAL_GAME_SLUGS: readonly string[] = ["switch-challenge"];

export function isFreeTrialGame(slug: string): boolean {
  return FREE_TRIAL_GAME_SLUGS.includes(slug);
}
