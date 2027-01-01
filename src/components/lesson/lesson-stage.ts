import { createContext, useContext } from 'react';
import type { BotMood } from '@/components/home/Bot';

/** What every question needs to know about the session around it. */
export interface LessonStage {
  language: string;
  /** How the robot is taking the answer so far. */
  mood: BotMood;
}

export const LessonStageContext = createContext<LessonStage>({ language: 'text', mood: 'idle' });
export const useLessonStage = () => useContext(LessonStageContext);
