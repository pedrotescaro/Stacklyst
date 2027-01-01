# ENADE center for ADS

The path `/trails/enade` brings together the five editions for Systems Analysis and Development Technology (ADS) published in the Inep collection: 2008, 2011, 2014, 2017 and 2021. ENADE is the Brazilian national exam for undergraduate students. Each booklet has 35 objective questions and five essay questions, for a total of 200 questions. The exam's perception questionnaire is not part of the mock exam.

## Sources and fidelity

- Collection: https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enade/provas-e-gabaritos
- Official identity: https://www.gov.br/inep/pt-br/centrais-de-conteudo/identidade-visual/avaliacoes-e-exames-educacionais
- Individual URLs: `src/lib/enade/sources.json`.
- Full booklets, final answer keys and answer standards: `public/enade/<ano>/`, where `<ano>` is the year.
- The full pages and the individual crops of the questions preserve the booklet's figures, tables, code and equations. Question 24 of 2008 uses a vector redraw checked against the original. The illustrated alternatives of 2014/29, 2017/20 and 2021/15 and the code of 2014/29 have a higher resolution version loaded when enlarged. Run `python scripts/import-enade-questions.py --image-details-only` to update those crops. There is enlargement, the original PDF and extracted text as a reading aid. The extraction does not replace the image for symbols and diagrams.
- Clicking or tapping “Abrir e ampliar” (Open and enlarge) opens the image in a full-screen viewer, with zoom from 100% to 600% relative to the fitted page. There is pinch, double tap, mouse wheel, dragging, zoom buttons and fit to screen. The fit uses the viewer's real space, and the PDF button opens the corresponding page of the official booklet. The dialog controls focus and page scrolling; Escape or Fechar (Close) return focus to the opening point. The local test included zoom and dragging on desktop and pinch through touch events in Chromium with an emulated phone.
- The logo is the first full signature of the official Enade 2026 identity PDF, rendered without redrawing or changing the brand.
- `scripts/import-enade.py` rebuilds pages and the catalog from the included PDFs. It requires PyMuPDF and Pillow. The catalog stores the SHA-256 of the three PDFs of each edition. The 2017 titles with fonts that cannot be extracted have an explicit page mapping, checked visually.
- `scripts/import-enade-questions.py` produces `questions.json` and the crops in `questions/` for all 200 questions, with the 875 alternatives of the 175 objective ones. The CID fonts without `ToUnicode` of 2014/2017 receive a Unicode map only in memory, from `scripts/enade-font-map.json`; the original PDFs remain intact. The map stores glyph correspondences, without redistributing font files. The limits of the diagrams in the alternatives of 2017/20 and 2021/15 and the five small pseudocode blocks of 2008/22 were checked against the original. Diagrams are presented as images that can be enlarged, without trying to replace them with an imprecise textual description.

## Study center

The ENADE center has nine sections at `/trails/enade`. The library has versioned articles in `content/enade`, with search, an index, a summary mode, mini quizzes and interactive diagrams. The question bank brings together the historical ADS collection and identifies the official items. The library's mini quizzes are original exercises.

### Mock exams, history and progress

- In **Simulados** (Mock exams), choose an official exam or customize by edition, component, quantity, order, duration and mode. The default exam has 40 questions and four hours. The old URLs by year and for a custom mock exam redirect to the center.
- Each attempt has an address at `/trails/enade/simulados/<id>`. The answers, the order of the alternatives, the current question, the marks and the timer are saved. An explicit pause stops the timer.
- In exam mode, the activity shows the answer key after it is finished. In practice mode, an objective choice is graded as soon as the student answers. Essay questions use the answer standard for self-assessment.
- In **Meu histórico** (My history), open the result of an earlier attempt, repeat the exam or practice the questions you got wrong. A repetition creates an independent attempt.
- **Minha evolução** (My progress) uses the persisted history and separates total answers from unique questions. The **Caderno de erros** (Mistake notebook) gathers incorrect answers. The **Revisão inteligente** (Smart review) uses those records to schedule reviews and suggest library topics.

The simulator's scores measure study performance. Grading uses Inep's canonical letters even with shuffled alternatives. Annulled and essay questions stay out of the automatic objective grading. The study comments are editorial. In question 9 of 2017, the explanation records the divergence in the statement about standard deviation and preserves alternative B of the final answer key.

### Persistence and deployment

The backend associates attempts, answers, favorites, reading progress, daily activity and review with the authenticated user. The Prisma migration `20261124120000_enade_study_center` creates six private tables. The Supabase Data API has no access to those tables. In a deployment, run `npx prisma migrate deploy` on the environment's database before making available the version that queries the new schema.

The first access imports the remote progress of the old keys in `MobileState` only once. Old drafts in this browser are recovered when they belong to the authenticated account. The frontend also preserves the local draft per attempt to recover interrupted saves. The simulator does not grant XP from the answers.

## Maintaining the library

Add new Markdown articles in the folder of the corresponding category. The article's header defines title, summary, order, level, tags, version, date and relations with other subjects. `content/enade/categories.json` defines the categories. The library uses GFM Markdown, KaTeX formulas and directives for callouts, exercises, diagrams and question references. See `src/lib/enade/library/markdown.ts` for the syntax.

Use the collection's IDs in `src/lib/enade/question-topics.json` and `src/lib/enade/question-insights.json` to associate subjects and comments with official questions. The answer key stays in the official catalog. The library's tests check the methodology, the anchors, the internal references and the links with the collection.

## Local verification

Run `npm run typecheck`, `npm run lint`, `npm run build` and `npm run test -- --dir src`. To run the center's integration test, point `ENADE_TEST_DATABASE_URL` to a disposable local PostgreSQL database that already has the schema and the ENADE migration.
