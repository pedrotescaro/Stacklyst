# Delivery: brand, access and functional integrity

The brand uses the supplied S as the first letter and `tacklyst` in **Sora SemiBold 600**, with **-0.02em** letter spacing, both in **#0083FE**. The revised proportion follows the owner's reference: a larger symbol and text with a font size equivalent to 0.76 of the height of the S. The shared components cover navigation, authentication, footers, the demo, loading, the favicon and the app. The opening first reveals the S, fixed, in 620ms; then the name, from 660ms. The nominal sequence ends at 1.56s, including a 360ms dissolve. After a successful sign-up/onboarding, it navigates when the opening ends; while preferences are being saved, it keeps only the header brand. Reduced motion disables the formation.

## Functional changes

- Password recovery by email, confirmation and resending without administrative confirmation. The reset requires a verified session and a 15-minute HttpOnly recovery proof.
- Onboarding saves feed and languages per user, filters the feed before pagination and starts trail selection.
- Updating an application returns only the public profile. The recruiter edits stage/feedback; the candidate sees the result and receives a notification with the job, the company and a link.
- Infrastructure failures of the executor do not change progress, grant XP or produce a win. Invalid results are rejected; duels without valid submissions end without a winner.
- Moderation validates the report and resolves deletion/cascades. Concurrent role changes preserve the last administrator; actions record transactional auditing with a minimum retention of 180 days.
- Chat queries the most recent messages, paginates the past and ignores responses from old conversations. Events derive their closing from the schedule. The ranking uses the real XP tiers and the selected language.

## Local evidence

| Check                            | Result                                                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Full web suite with V8           | **701 tests passed**, 11 skipped, 132 files passed                                                           |
| Coverage of the selected areas   | **62.5% lines**, 58.66% statements, 48.7% branches; scope in `vitest.config.ts`                              |
| Recovery / onboarding / auditing | Forgot-password endpoint, onboarding endpoint, onboarding parsing and auditing module: **100% of the lines** |
| Isolated PostgreSQL 17           | **4 integrations passed**, including concurrent demotion and real retention                                  |
| Duel concurrency                 | 50 simultaneous resolutions converge to one reward (contract test)                                           |
| Production build                 | Passed, including a run of the packaged JS/TS evaluator and public/hidden cases, without external calls      |
| Web and mobile typecheck         | Passed                                                                                                       |
| Web ESLint                       | 0 errors; 407 warnings that already existed or are outside the immediate scope                               |
| Web audit                        | **0 vulnerabilities** after compatible patches and the removal of an unused HTML dependency                  |
| Mobile                           | Typecheck, lint, configuration, notifications, Expo install check and Hermes Android/iOS export passed       |

The scan had **zero axe violations** in 14 views. After removing two sequential entrances, the local LCP of the home page was **1.30 s on desktop and 1.964 s on the phone**, with zero CLS. The final confirmation repeated the home page at both sizes.

`web-quality.json` contains the measurement in local Chrome over the production build, at widths 1440 and 390 px. The script checks brand color, overflow, focus, reduced motion, JavaScript errors, axe WCAG 2.2 AA, LCP and CLS. The local measurement does not prove the Core Web Vitals of real users or full accessibility with assistive technologies.

`coverage-summary.json` contains coverage per file for the selected areas, including code that already existed in those modules. The measurement is deliberately explicit: it does not represent coverage of the whole application or claim high coverage of every service.

The new sequential opening passed in the production build and in **14 targeted tests** of sign-up, navigation, completion of the animation and a single brand while onboarding is being saved. `artifacts/brand/sequential-entry-verification.json` records frames at 200, 640, 850 and 1100ms at widths **320, 390 and 1440px**: fixed S, name hidden until the symbol finishes, no overlap, the same color and a proportion similar to the reference (S/text: 1.40 on the phone and 1.375 on desktop; reference 1.385). The real completion and the reduced motion preference also passed. Completion follows the transition end event, with a fallback and protection against duplicate navigation.

`artifacts/brand/native-brand-verification.json` records the app's icons and signature, its configuration and the Hermes Android/iOS and web exports. The exported favicon contains the new blue S. Typecheck, lint and the configuration test passed. The new native icons need another binary to appear in the installed app; no APK was generated and no visual validation was done on a device. Frame evidence in the browser does not prove the compositor's frame rate or smoothness on a real device. The artifacts `loading-verification.json` and `sora-verification.json` preserve the measurements of earlier revisions.

## Pending environment items

1. Configure and prove Supabase's SMTP, templates and allowed URLs with an authorized test account. No real email was sent in this task. See `docs/security/auth-email-setup.md`.
2. The migration `20261027010000_security_audit_retention` was applied and verified in the production database on **October 27, 2026**, before the code was published, with SQL and the Prisma record in the same transaction. The table, RLS, indexes, trigger and absence of privileges for `anon`/`authenticated` were checked after the commit; the earlier history and user data were preserved. Evidence: `production-audit-migration.json`. The authenticated cleanup still has to be scheduled. Still open are the historical migration of the missing `EventChallenge`, an old checksum divergence and the earlier failure when bootstrapping an empty database; see `docs/security/audit-retention.md`.
3. The mobile audit still has **5 high and 3 moderate transitive** findings. There was no SDK update or incompatible override to hide the problem. Expo Doctor passed 20/21; the remaining item marks `react-native-render-html` as unmaintained. Details in `mobile-validation.json`. The CI gate `npm audit --audit-level=high` is still blocked on mobile.
4. The mobile bundles do not prove installation, keyboard, layout or playback on a device. No new APK was generated. The ranking by division filters the first 50 of the query and states that limit in the interface.

To repeat: `npm test -- --coverage`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm audit --audit-level=high`; with a production server on port 3100, `node scripts/verify-web-quality.mjs`. The PostgreSQL integration has an opt-in restricted to the disposable database described in the auditing documentation.
