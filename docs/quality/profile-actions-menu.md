# Profile actions

The header of other people's profiles has, in this order, three dots, message and Seguir/Seguindo (Follow/Following). The first two controls are circular, with an outline and a touch area of 44 × 44 px. The follow button uses the same outline and height, with a stable width to keep the alignment.

Desafiar (Challenge) and Bloquear (Block) are in the three-dot menu. Desafiar keeps the existing invitation flow. Bloquear opens a confirmation with cancellation, contained focus and focus returned to the originating button. The loose block option was removed. Editing one's own profile remains available without these visitor controls.

Mensagem (Message) opens `/messages?to=<username>` and selects the existing conversation or prepares a draft using the profile's current data. Opening the draft sends no messages and creates no records on the server. Unavailable or blocked profiles do not open a new conversation. The existing APIs still apply the block.

## Verification on October 29, 2026

- 27 tests passed, covering the menu by keyboard, challenge, confirmation/cancellation, focus return, profile editing and resolution of the recipient.
- The production build, the code executor's smoke test and the typecheck passed.
- ESLint of the changed files passed without errors.
- Local visual check at 1440, 390 and 320 px: the three controls stay on the same line, are at least 44 px and cause no horizontal scrolling.
- The menu offers the two actions and returns focus with Escape. The confirmation showed no violations in axe WCAG 2.2 AA at the three widths checked.

The captures in `.impeccable/review/profile-actions/` use the real components, the global CSS and the build's Inter font, with local demonstration data and the side navigation/posts replaced in the fixture. This checks the layout and the local interaction; it does not prove an authenticated session or message delivery in production. The recipient tests cover the preparation of the conversation without writing.
