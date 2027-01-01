import type { gameIcons } from '../../lib/game-icons';
import type { SKILLS } from '../../lib/mundinho/rules';

/** The drawing on each battle action: aim, repair and raw power. */
export const SKILL_ICONS: Record<(typeof SKILLS)[number]['id'], keyof typeof gameIcons> = {
  strike: 'target',
  focus: 'heart',
  burst: 'bolt',
};
