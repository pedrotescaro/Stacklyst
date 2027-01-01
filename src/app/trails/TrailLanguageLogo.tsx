import Image from 'next/image';
import { languageIcons } from '@/lib/game-icons';

export const TRAIL_LANGUAGE_CODES = ['JS', 'TS', 'PYTHON', 'RUST', 'GO', 'JAVA'] as const;

export type TrailLanguageCode = (typeof TRAIL_LANGUAGE_CODES)[number];
export const TRAIL_COURSE_CODES = [...TRAIL_LANGUAGE_CODES, 'ENADE'] as const;
export type TrailCourseCode = (typeof TRAIL_COURSE_CODES)[number];

interface TrailLanguageMetadata {
  color: string;
  label: string;
}

export const TRAIL_LANGUAGE_METADATA: Record<TrailCourseCode, TrailLanguageMetadata> = {
  ENADE: {
    color: '#0083fe',
    label: 'Curso Enade · ADS',
  },
  JS: {
    color: '#f0db4f',
    label: 'JavaScript',
  },
  TS: {
    color: '#007acc',
    label: 'TypeScript',
  },
  PYTHON: {
    color: '#5a9fd4',
    label: 'Python',
  },
  RUST: {
    color: '#dea584',
    label: 'Rust',
  },
  GO: {
    color: '#6ad7e5',
    label: 'Go',
  },
  JAVA: {
    color: '#ea2d2e',
    label: 'Java',
  },
};

export function isTrailLanguage(language: string): language is TrailLanguageCode {
  return TRAIL_LANGUAGE_CODES.includes(language as TrailLanguageCode);
}

export function isTrailCourse(course: string): course is TrailCourseCode {
  return TRAIL_COURSE_CODES.includes(course as TrailCourseCode);
}

export function getTrailLanguageMetadata(language: string) {
  const normalizedLanguage = language.toUpperCase();
  if (!isTrailCourse(normalizedLanguage)) return TRAIL_LANGUAGE_METADATA.JS;
  return TRAIL_LANGUAGE_METADATA[normalizedLanguage];
}

interface TrailLanguageLogoProps {
  language: string;
  className?: string;
}

export function TrailLanguageLogo({ language, className = '' }: TrailLanguageLogoProps) {
  const code = language.toUpperCase();

  // Enade is not a language: it keeps the exam's own logo.
  if (code === 'ENADE') {
    return (
      <Image
        src="/enade/logo.png"
        alt=""
        aria-hidden="true"
        width={32}
        height={32}
        unoptimized
        draggable={false}
        className={`${className} rounded bg-white object-contain p-0.5`}
      />
    );
  }

  const icon = isTrailLanguage(code) ? code : 'JS';
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      data-language={icon}
      className={className}
      dangerouslySetInnerHTML={{ __html: languageIcons[icon] }}
    />
  );
}
