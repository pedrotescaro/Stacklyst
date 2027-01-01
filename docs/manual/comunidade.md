# Home page and personal features

## Root and feed

`src/app/page.tsx` queries `getAuthIdentity` and gives the initial identity to `HomeClient`; the route is dynamic. The public root and the signed-in `/feed` are separate surfaces. Sign-up, login and recovery have their own pages and APIs.

The editor in `src/components/composer` collects content. Routes validate and forward to the domain. `post.service.ts` handles posts; `post-access.service.ts` applies access; `reaction.service.ts` handles reactions; search has its own services and filters. A local media preview does not prove a completed upload.

For a missing post, check session, pagination, filters, blocks, visibility and existence. Do not remove access control to fix an empty list.

## Profile and social relations

`/profile/[username]` identifies the account by URL. The display name personalizes the presentation; it must not be used as a unique identifier. `profile-style.ts` resolves the shared visual identity. The profile API validates fields and keeps reserved configuration.

Following creates a directed relation. Mutual friendship requires both directions. Recommendations do not create friendships automatically. `BlockService` restricts interactions and queries; its effect goes beyond hiding a button.

## Titles, badges and certificates

A title is a displayable personalization/achievement. Badges and verifiable certificates have their own criteria. A title bought in the RPG does not prove a completed trail.

`TitlesShowcaseView.tsx` presents titles; `profile-customization.ts` and its service define the catalog, personalization and granting. Check the title rule tests when changing requirements or selection.

`credentials/catalog.ts` defines criteria; `repository.ts` verifies evidence and issues/queries; `integrity.ts` protects the snapshot; `pdf.ts` generates the document; `badge-art.ts` and `language-logos.ts` share the art. The public query tells validity, revocation and integrity failure apart. The QR code points to verification. A visual signature is not a cryptographic signature; the content estimate must not be announced as real measured hours.

## Ranking

`learning/rewards.ts` defines level, tiers and the general tiebreak by XP/name/ID. `leaderboard.ts`, `period-leaderboard.ts`, `xp-periods.ts` and `language-xp.ts` separate total, period and language. Different rankings can legitimately give the same person different positions. Do not derive a period by subtracting an arbitrary number from the total. See [periods](../ranking-periods.md).

## Notifications

`NotificationService` creates and queries records per recipient, with visibility/blocks. `/api/notifications` and `/api/notifications/unread-count` support the list and the counter. Type, resource and actor help build the destination; opening the destination still requires authorization.

A persisted record, a read state and a push are different things. A push failure does not erase the confirmed record. An old notification can point to a resource whose state has changed. Repeatable operations should use the stable event identity available in the domain to avoid duplicates.

## Chat

`/messages`, `/api/messages` and `/api/messages/chats` present conversations and history. The API identifies participants and applies blocks. Message reactions have their own association, separate from post reactions. `pagination.ts` offers cursors, which do not grant permission.

Loading history does not prove delivery of a new message. A network error must allow recovery without claiming success. Test access with two participants and a third identity without permission.

## Bookmarks

`/bookmarks` queries saved references. `client/post-bookmarks.ts` coordinates the client integration; the post's bookmark route validates mutations. Saving does not create an independent copy or make private content public. Deletion or a change of visibility can affect later availability.

## Settings

`settings/page.tsx` organizes account, appearance, sounds, language, blocked people and account actions. Local state serves editing; persistence depends on the API. Updates have to invalidate the user cache when needed.

`theme.ts` synchronizes the theme; `LanguageContext` provides language/translations; sound preferences control feedback. A visual setting does not grant an administrative role. Profile avatar data and RPG character data have different contracts.

## Administration and privacy

`/admin`, `/api/admin` and `admin.service.ts` handle management; `security-audit.ts` records sensitive actions. The evaluator role depends on the application flow; recruiter access also depends on the company. The audit records actor/action/resource, without copying tokens, passwords or full private content.
