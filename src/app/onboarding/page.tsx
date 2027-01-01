import { redirect } from 'next/navigation';
import { onest } from '@/components/home/font';
import { getAuthUser } from '@/lib/auth';
import { FOUNDATION_COURSES } from '@/lib/learning/foundations';
import { ONBOARDING_STATE_KEY, parseOnboarding } from '@/lib/onboarding';
import { prisma } from '@/lib/prisma';
import { Onboarding } from './Onboarding';
import type { Course, Language } from './flow';

/** A number this small would not convince anyone. */
const MIN_LEARNERS = 10;

/** People who earned XP. The screen works without it, so a failure only hides the line. */
async function countLearners() {
  try {
    const learners = await prisma.user.count({ where: { total_xp: { gt: 0 } } });
    return learners >= MIN_LEARNERS ? learners : null;
  } catch {
    return null;
  }
}

/** Only the numbers go to the browser, never the lessons and their answers. */
const COURSES = Object.fromEntries(
  FOUNDATION_COURSES.map((course) => [
    course.language,
    {
      firstLessonId: course.lessons[0].id,
      lessons: course.lessons.length,
      minutes: course.lessons.reduce((sum, lesson) => sum + parseInt(lesson.estimatedTime), 0),
    },
  ])
) as Record<Language, Course>;

export default async function OnboardingPage() {
  const user = await getAuthUser();
  if (!user) redirect('/login');
  const [state, learners] = await Promise.all([
    prisma.mobileState.findUnique({
      where: { user_id_key: { user_id: user.id, key: ONBOARDING_STATE_KEY } },
    }),
    countLearners(),
  ]);
  return (
    <div className={onest.variable}>
      <Onboarding
        userId={user.id}
        username={user.username}
        saved={parseOnboarding(state?.value)}
        courses={COURSES}
        learners={learners}
      />
    </div>
  );
}
