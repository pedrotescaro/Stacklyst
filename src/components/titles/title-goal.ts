import type { AchievementDefinition, ProfileCatalog } from '@/lib/profile-customization';

/**
 * What a title asks for, in a few words. The complete rule, with its limits and dates,
 * comes from `getAchievementInstructions`.
 */
export function getTitleGoal(
  { metric, target, hashtag, eventId }: AchievementDefinition['requirement'],
  events: ProfileCatalog['events'],
  isEnglish: boolean
): string | null {
  const n = target.toLocaleString(isEnglish ? 'en-US' : 'pt-BR');
  const say = (pt: string, en: string) => (isEnglish ? en : pt);
  const one = target === 1;
  const tag = hashtag ?? events.find((event) => event.id === eventId)?.hashtag;

  switch (metric) {
    case 'posts':
      return one
        ? say('Faça sua primeira postagem', 'Publish your first post')
        : say(`Publique ${n} postagens`, `Publish ${n} posts`);
    case 'comments':
      return one
        ? say('Escreva um comentário', 'Write a comment')
        : say(`Escreva ${n} comentários`, `Write ${n} comments`);
    case 'firstDayComments':
      return one
        ? say('Comente no dia 1 de qualquer mês', 'Comment on the first day of any month')
        : say(`Comente ${n} vezes no dia 1 do mês`, `Comment ${n} times on the first of a month`);
    case 'hashtagPosts':
    case 'eventPosts':
      if (!tag) return null;
      return one
        ? say(`Publique com #${tag}`, `Publish with #${tag}`)
        : say(`Publique ${n} vezes com #${tag}`, `Publish ${n} times with #${tag}`);
    case 'eventComments':
      if (!tag) return null;
      return one
        ? say(`Comente em um post com #${tag}`, `Comment on a post with #${tag}`)
        : say(`Comente em ${n} posts com #${tag}`, `Comment on ${n} posts with #${tag}`);
    case 'eventComplete':
      return say('Cumpra todas as metas do evento', 'Complete every goal of the event');
    case 'peopleHelped':
      return one
        ? say('Responda a uma pessoa', 'Reply to one person')
        : say(`Responda a ${n} pessoas`, `Reply to ${n} people`);
    case 'likes':
      return one
        ? say('Receba uma curtida', 'Receive a like')
        : say(`Receba ${n} curtidas`, `Receive ${n} likes`);
    case 'followers':
      return one
        ? say('Ganhe um seguidor', 'Gain a follower')
        : say(`Alcance ${n} seguidores`, `Reach ${n} followers`);
    case 'learningActivities':
      return one
        ? say('Conclua um exercício de trilha', 'Complete a trail exercise')
        : say(`Conclua ${n} exercícios de trilha`, `Complete ${n} trail exercises`);
    case 'completedTrails':
      return one
        ? say('Conclua uma trilha inteira', 'Complete a whole trail')
        : say(`Conclua ${n} trilhas inteiras`, `Complete ${n} whole trails`);
    case 'completedTrailPython':
      return say('Conclua a trilha Python do Zero', 'Complete the Python from Scratch trail');
    case 'completedTrailRust':
      return say('Conclua a trilha Rust do Zero', 'Complete the Rust from Scratch trail');
    default:
      return null;
  }
}
