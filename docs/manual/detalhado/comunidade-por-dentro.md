# Community, identity and personal features

## Home page and feed

The public root and the authenticated feed are different surfaces. `src/app/page.tsx` resolves the initial identity for `HomeClient`. The feed area brings together posts and filters. The client's choice of a screen does not replace authenticated access where it is required.

[PostService](../../../src/services/post.service.ts) organizes creation and queries. On creation, the author/`client_id` combination makes it possible to recognize a repeated request. Media assets are checked against the owner's records: an arbitrary URL must not be equivalent to an authorized upload.

The service creates the post and its database effects; the interface must handle waiting, error and confirmed response. Saving the preview of an image in React state does not mean that the file finished uploading or is available for posting.

## Queries and personalization

`getFeed` accepts search, language, author, a filter for followed people, ordering, a cursor and queries by interaction. The followed filter uses the current user's relations; a user without a session does not receive a fictional list of followed people. `visiblePostWhere` applies the audience and the author's visibility before delivering the content.

The general recent feed can reorder the queried page by language affinity and followed relations. That does not mean loading the whole database to decide the ranking. Popular ordering in the followed set has its own cursor. Do not mix the cursors of different criteria as if they represented the same position.

For a missing post, examine: existing record → audience → blocks → filters → cursor → ordering of the page. Removing authorization to “make it show up” is a maintenance mistake.

## Replies and threads

`Answer` points to the post, to the author and optionally to a parent reply. The `parent_id` field produces the threading. The page queries root replies and includes replies at certain levels; the interface limits indentation and presents replies according to their position.

An editorial thread uses post `(1/N)`, reply `(2/N)` and continuations linked to the previous one. The visual order also depends on `created_at`. Numbering messages without setting up the links does not produce the same threading.

Accepting an answer and voting have their own contracts. Replying does not grant the right to edit the original post. The author of the message, the author of the post and the moderator are different roles in the operation.

## Reactions, votes and polls

The catalog of post reactions accepts `FIRE`, `HEART`, `LAUGH`, `CLAP` and `BULB`. The user/post association is unique. Selecting the same type does not create another row; switching the type updates the reaction; removing it handles the reversal according to that flow's reward.

The reaction service serializes the transition with changes to the user's XP. In the reversal observed, the decrease is limited so XP does not become negative, and the period and language movements are kept consistent.

A vote on a post, a reaction and a vote on a poll option are different data. A poll percentage must derive from the authorized options and votes, not from the number of reactions on the post. Message reactions also have their own table and endpoints.

## Media and music

The editor brings together text, code and attachments according to the contract. The domain validates ownership of the attachments and type compatibility. The presentations of photos/videos/audio/GIF and music use specific components; a post with music does not have to be a code submission.

Music integrations depend on the provider's availability and configuration. Running a search or resolving a link does not represent an unrestricted playback license. The manual describes the implemented path, without claiming permanent availability of the external service.

## Profile and visual identity

The profile combines account, display name, bio, optional information and preferences. `username` is a URL identifier; the display name is presentation and can have spaces, symbols and style. Do not use the display name as a unique authorization key.

[profile-style.ts](../../../src/lib/profile-style.ts) normalizes the identity shared by avatar, name and title. [profile-customization.ts](../../../src/lib/profile-customization.ts) declares schemas and the catalog; the [personalization service](../../../src/services/profile-customization.service.ts) checks data, item availability, version and persistence.

| Personalization (Personalização) | Representation and care                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| Frame                            | Catalog ID, decoration and color; do not accept a free privileged structure         |
| Name                             | Color, bold, italic and underline according to the schema                           |
| Banner                           | Validated mode, colors, image and position                                          |
| Appearance                       | Color tokens of the profile, not unrestricted arbitrary CSS                         |
| Flags                            | Known identifiers and a limited quantity                                            |
| Tags                             | List and associated colors according to the contract                                |
| Studies                          | Declared subjects and details; they are not proof of completion                     |
| Social networks                  | Validated optional links/fields; they do not authorize an integration by themselves |
| Equipped title                   | Depends on the catalog and on being made available to the user                      |

Private conversation preferences are kept separate from the public presentation. Versioned updates help detect concurrent editing; a screen that has been open for a long time must not silently overwrite a newer version.

## Achievements, titles, badges and certificates

The service gathers metrics such as posts, comments, people helped, followers, learning activities and event conditions. The catalog declares the requirement and the rarity. Reconciliation compares metrics and persists eligible achievements, instead of trusting a flag sent by the browser.

A title is an element shown on the profile. The historical badge is another association of the schema. A learning credential checks learning requirements and integrity. Do not treat the three as synonyms, and do not use ownership of an RPG cosmetic as academic proof.

## Social relations and discovery

[FollowService](../../../src/services/follow.service.ts) coordinates the directional relation. The [recommendation service](../../../src/services/follow-recommendation.service.ts) selects suggestions according to the available sources and filters; suggesting is not equivalent to following automatically.

[BlockService](../../../src/services/block.service.ts) prevents interactions and takes part in query filters. An adequate test checks both directions and the effect on content, chat and invitations. Blocking must not be just a decorative list in settings.

## Ranking

The system distinguishes total, period and language. The general ranking breaks ties by username and ID after XP. The week/month rank has to use the movements of the period; it must not be calculated as an invented fraction of the total.

Reactions can have XP reversed; importing editorial characters can create initial illustrative XP that is not equivalent to real learning activity. This reinforces the need to use the right source for each panel and credential.

## Notifications

[NotificationService](../../../src/services/notification.service.ts) creates records per recipient and handles queries/read state. List, unread counter and push delivery are different steps. A notification can remain stored even if the push fails.

The record includes type, resource and context for navigation. Opening the destination applies authorization again; a notification is not an access token for applications or conversations. When the resource has already changed state, the interface has to handle that destination without automatically running the original action again.

## Chat

The [messages API](../../../src/app/api/messages/route.ts) resolves the user and checks the recipient and blocks. In the implementation observed, sending is limited to 30 requests per minute in this flow. After writing, it tries to create the notification; a failure of that attempt is recorded separately.

The history selects messages sent in both directions between the current user and the recipient. It fetches 101 rows to build a page of up to 100, returns them in presentation order and reports the next cursor in a header. `Cache-Control: private, no-store` avoids treating a conversation as a cacheable public response.

The route also contains compatibility code that creates/checks the reactions table and a fallback query without reactions. That is an existing technical behavior, not a recommendation to replace migrations with DDL during requests.

## Bookmarks

Saving links a user and a post. The list must keep respecting the audience/blocks and the existence of the content. It is not a file independent of the post: deleting or restricting the post can affect its availability for those who saved it.

`client/post-bookmarks.ts` coordinates the client update across surfaces. This shared state avoids visual divergence, but the database and the API remain the confirmation of the bookmark.

## Settings and administration

Settings group account, appearance, sounds, language, blocked users and account operations. Some effects are local or synchronized through preferences; persistent changes require the corresponding API. Changing the theme does not change permissions.

Administration uses specific sources and routes, with auditing of sensitive actions. Changing the evaluator role generically does not replace an approved application. Recruiter management does not remove company ownership. Audit records must make it possible to identify actor, action and resource without recording passwords or tokens.

## Daily quiz

[generateDailyQuiz](../../../src/services/daily-quiz.service.ts) normalizes the date to the start of the UTC day and uses uniqueness by `scheduled_for`. If a question already exists, it returns the existing one. It selects among up to 100 recent public posts in the planned interval and uses a reviewed question related to the content; the function explicitly declares generation without AI.

When there is no eligible content, it can return `null`. That is not the same as inventing a question to fill the interface. The UTC day of this selection is different from the São Paulo civil day used for the RPG chest. `QuizService.validateQuizAnswer` checks origin, audience and reserved IDs before treating an attempt as a regular quiz.

## Reports

Content reports are records for administrative review and action. The person who reports does not gain the power to delete or access to the panel because of it. The moderation flow uses its own domain and auditing.

## Image upload

The [generic upload route](../../../src/app/api/upload/route.ts) requires a user, receives multipart, limits the file to 5 MiB and accepts raster JPEG, PNG, GIF and WebP. It checks the signature bytes, not only the MIME type informed, and uses the flow's processing/storage. Other media endpoints can have different contracts; do not automatically apply this limit to audio/video.

## Editorial community

The November collection contains fictional profiles identified as a demonstration, with their own voices and styles. It uses a shared catalog, stable IDs and an incremental import. It does not fabricate likes, views or followers and does not send messages to real members to simulate engagement.

The `community:seed` command without arguments shows the plan. `--apply` changes only reserved identities and managed content. It is different from `prisma db seed`, which clears data in the development seed. See [the collection's documentation](../../DEMO_COMMUNITY.md).
