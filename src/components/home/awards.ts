/**
 * Real achievements shown as samples on the landing page. The full catalogue is
 * server-only, so `awards.test.ts` checks these against it.
 */
export const SAMPLE_AWARDS = [
  {
    language: 'JS',
    kind: 'course',
    title: ['JavaScript do zero', 'JavaScript from Scratch'],
    label: ['Curso concluído', 'Course completed'],
  },
  {
    language: 'PYTHON',
    kind: 'section',
    title: ['Python do zero · Primeiros programas', 'Python from Scratch · First programs'],
    label: ['Seção concluída', 'Section completed'],
  },
  {
    language: 'GO',
    kind: 'practice',
    title: ['Projeto: meta de economia', 'Project: savings goal'],
    label: ['Prática concluída', 'Practice completed'],
  },
  {
    language: 'JAVA',
    kind: 'first_lesson',
    title: ['Primeira lição concluída', 'First lesson completed'],
    label: ['Primeiro passo', 'First step'],
  },
  {
    language: 'TS',
    kind: 'section',
    title: ['TypeScript do zero · Código reutilizável', 'TypeScript from Scratch · Reusable code'],
    label: ['Seção concluída', 'Section completed'],
  },
  {
    language: 'RUST',
    kind: 'course',
    title: ['Rust do zero', 'Rust from Scratch'],
    label: ['Curso concluído', 'Course completed'],
  },
] as const;
