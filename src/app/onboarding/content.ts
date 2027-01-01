import type { BotMood } from '@/components/home/Bot';
import type { Blocker, Goal, Language, Level } from './flow';

export type Text = (pt: string, en: string) => string;
type Pair = readonly [pt: string, en: string];

interface Choice<T extends string> {
  id: T;
  title: Pair;
  note?: Pair;
  reply: Pair;
  mood: BotMood;
}

export const GOALS: Choice<Goal>[] = [
  {
    id: 'job',
    title: ['Trabalhar na área', 'Work in tech'],
    note: ['Primeira vaga ou mudança de carreira', 'First job or a career change'],
    reply: ['Então bora praticar bastante.', 'Then let’s practice a lot.'],
    mood: 'happy',
  },
  {
    id: 'school',
    title: ['Ir bem nos estudos', 'Do well in school'],
    note: ['Faculdade, curso ou escola', 'College, a course or school'],
    reply: [
      'Dá pra treinar aqui o que você vê na aula.',
      'You can practice what you see in class.',
    ],
    mood: 'happy',
  },
  {
    id: 'project',
    title: ['Criar um projeto meu', 'Build my own project'],
    note: ['Site, jogo, app, bot…', 'A site, a game, an app, a bot…'],
    reply: ['Quero ver isso funcionando.', 'I want to see it running.'],
    mood: 'prompt',
  },
  {
    id: 'work',
    title: ['Crescer no trabalho', 'Grow at work'],
    note: ['Já sou da área', 'I’m already in tech'],
    reply: ['Um pouco por dia já faz diferença.', 'A little every day adds up.'],
    mood: 'happy',
  },
  {
    id: 'curious',
    title: ['Matar a curiosidade', 'Just curious'],
    note: ['Sem pressa nenhuma', 'No rush at all'],
    reply: ['Ótimo motivo. Bora fuçar.', 'Great reason. Let’s poke around.'],
    mood: 'prompt',
  },
];

export const LEVELS: Choice<Level>[] = [
  {
    id: 'zero',
    title: ['Nunca programei', 'I’ve never coded'],
    note: ['Começo do zero', 'Starting from scratch'],
    reply: ['Perfeito. A primeira lição começa daí.', 'Perfect. The first lesson starts there.'],
    mood: 'happy',
  },
  {
    id: 'basic',
    title: ['Sei o básico', 'I know the basics'],
    note: ['Variável, if, um pouco de laço', 'Variables, if, a bit of loops'],
    reply: ['Então o começo vai passar rápido.', 'Then the start will fly by.'],
    mood: 'prompt',
  },
  {
    id: 'coding',
    title: ['Já programo', 'I already code'],
    note: ['Quero praticar mais', 'I want more practice'],
    reply: ['Então vou caprichar no seu desafio.', 'Then I’ll make your challenge count.'],
    mood: 'effort',
  },
];

/** `answer` is what Stacklyst really does about it. It comes back on the plan. */
export const BLOCKERS: (Choice<Blocker> & { answer: Pair })[] = [
  {
    id: 'start',
    title: ['Não sei onde começar', 'I don’t know where to start'],
    reply: ['Tanta opção que trava, né?', 'So many options it freezes you, right?'],
    answer: [
      'A trilha já vem em ordem. É só abrir a próxima lição.',
      'The trail is already in order. Just open the next lesson.',
    ],
    mood: 'oops',
  },
  {
    id: 'stuck',
    title: ['Travo e ninguém me ajuda', 'I get stuck with no help'],
    reply: ['Um erro besta e lá se vai a noite.', 'One silly error and the night is gone.'],
    answer: [
      'Poste a dúvida junto com o código e peça ajuda à comunidade.',
      'Post your question with the code and ask the community for help.',
    ],
    mood: 'oops',
  },
  {
    id: 'forget',
    title: ['Vejo aula e esqueço', 'I watch and then forget'],
    reply: ['Assistir parece aprender. Engana.', 'Watching feels like learning. It tricks you.'],
    answer: [
      'Toda lição pede que você responda e escreva código.',
      'Every lesson asks you to answer and write code.',
    ],
    mood: 'sleep',
  },
  {
    id: 'quit',
    title: ['Começo e depois paro', 'I start and then stop'],
    reply: ['Acontece. Voltar também conta.', 'It happens. Coming back counts too.'],
    answer: [
      'A ofensiva marca cada dia de estudo, e seu progresso fica salvo.',
      'Your streak marks every study day, and your progress is saved.',
    ],
    mood: 'oops',
  },
  {
    id: 'time',
    title: ['Falta tempo', 'I don’t have time'],
    reply: ['Cabe no intervalo do café.', 'It fits in a coffee break.'],
    answer: [
      'As primeiras lições levam cerca de 9 minutos cada.',
      'The first lessons take about 9 minutes each.',
    ],
    mood: 'effort',
  },
  {
    id: 'alone',
    title: ['Estudar só desanima', 'Studying alone is discouraging'],
    reply: ['Aqui você não fica sozinho.', 'You’re not alone here.'],
    answer: [
      'Chame alguém para um duelo de código ou acompanhe quem estuda o mesmo.',
      'Challenge someone to a code duel or follow people learning the same thing.',
    ],
    mood: 'oops',
  },
  {
    id: 'none',
    title: ['Nada, tô tranquilo', 'Nothing, I’m good'],
    reply: ['Boa! Então é só abrir o editor.', 'Nice! Then just open the editor.'],
    answer: [
      'Quando quiser mais, tem duelo e ranking esperando.',
      'When you want more, duels and the ranking are waiting.',
    ],
    mood: 'happy',
  },
];

interface LanguageLook {
  /** How the robot says hi. */
  hello: string;
  /** The landing block that falls next to the robot. */
  block: string;
  phones: string;
  eyes: string;
  /** Adds five to a number. */
  easy: string;
  /** Adds 1, 2 and 3 in a loop. */
  hard: string;
}

export const LANGUAGES: Record<Language, LanguageLook> = {
  JS: {
    hello: 'console.log("oi")',
    block: '=>',
    phones: '#f7df1e',
    eyes: '#ffe95c',
    easy: 'let xp = 20;\nxp = xp + 5;\nconsole.log(xp);',
    hard: 'let total = 0;\nfor (let i = 1; i < 4; i++) {\n  total += i;\n}\nconsole.log(total);',
  },
  TS: {
    hello: 'type Oi = "oi"',
    block: ': T',
    phones: '#3b8be0',
    eyes: '#8cc4ff',
    easy: 'let xp: number = 20;\nxp = xp + 5;\nconsole.log(xp);',
    hard: 'let total: number = 0;\nfor (let i = 1; i < 4; i++) {\n  total += i;\n}\nconsole.log(total);',
  },
  PYTHON: {
    hello: 'print("oi")',
    block: 'def',
    phones: '#4b8bbe',
    eyes: '#ffd94d',
    easy: 'xp = 20\nxp = xp + 5\nprint(xp)',
    hard: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
  },
  RUST: {
    hello: 'println!("oi")',
    block: 'fn',
    phones: '#e0764a',
    eyes: '#ffb694',
    easy: 'let mut xp = 20;\nxp = xp + 5;\nprintln!("{}", xp);',
    hard: 'let mut total = 0;\nfor i in 1..4 {\n    total += i;\n}\nprintln!("{}", total);',
  },
  GO: {
    hello: 'fmt.Println("oi")',
    block: 'go',
    phones: '#00add8',
    eyes: '#7be9f5',
    easy: 'xp := 20\nxp = xp + 5\nfmt.Println(xp)',
    hard: 'total := 0\nfor i := 1; i < 4; i++ {\n    total += i\n}\nfmt.Println(total)',
  },
  JAVA: {
    hello: 'System.out.println("oi")',
    block: 'new',
    phones: '#ea4c4d',
    eyes: '#ffb199',
    easy: 'int xp = 20;\nxp = xp + 5;\nSystem.out.println(xp);',
    hard: 'int total = 0;\nfor (int i = 1; i < 4; i++) {\n    total += i;\n}\nSystem.out.println(total);',
  },
};

interface Option {
  label: string;
  note: Pair;
  right?: boolean;
}

/** People who already know the basics get the loop. Written for this screen, not taken from a lesson. */
export function challengeFor(language: Language, level: Level | null) {
  const hard = level !== null && level !== 'zero';
  const options: Option[] = hard
    ? [
        {
          label: '3',
          note: ['3 é só o último valor de i.', '3 is only the last value of i.'],
        },
        {
          label: '6',
          note: ['Isso! 1 + 2 + 3 dá 6.', 'Yes! 1 + 2 + 3 is 6.'],
          right: true,
        },
        {
          label: '10',
          note: ['Quase. O 4 fica de fora do laço.', 'Close. The loop stops before 4.'],
        },
      ]
    : [
        {
          label: '20',
          note: ['20 é o valor de antes da soma.', '20 is the value before the sum.'],
        },
        {
          label: '205',
          note: [
            'Seria 205 se fossem textos. Aqui são números.',
            'It would be 205 with text. These are numbers.',
          ],
        },
        {
          label: '25',
          note: ['Isso! 20 + 5 dá 25.', 'Yes! 20 + 5 is 25.'],
          right: true,
        },
      ];
  return { code: LANGUAGES[language][hard ? 'hard' : 'easy'], options };
}

export const DAYS: { short: Pair; long: Pair }[] = [
  { short: ['dom', 'Sun'], long: ['domingo', 'Sunday'] },
  { short: ['seg', 'Mon'], long: ['segunda', 'Monday'] },
  { short: ['ter', 'Tue'], long: ['terça', 'Tuesday'] },
  { short: ['qua', 'Wed'], long: ['quarta', 'Wednesday'] },
  { short: ['qui', 'Thu'], long: ['quinta', 'Thursday'] },
  { short: ['sex', 'Fri'], long: ['sexta', 'Friday'] },
  { short: ['sáb', 'Sat'], long: ['sábado', 'Saturday'] },
];

export function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours}h${String(rest).padStart(2, '0')}` : `${hours}h`;
}

export const STUDY_URL = 'https://pubmed.ncbi.nlm.nih.gov/24821756/';
