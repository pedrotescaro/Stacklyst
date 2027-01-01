# Editorial demonstration community

This collection adds fictional profiles and programming content to Stacklyst. Each bio identifies the profile as a demonstration. The voices, display names, themes and visual combinations are distinct; they do not represent people or external accounts with similar names.

## Content

- 10 profiles with an avatar, a colored bold name, a frame, a title, tags and a gradient banner.
- 12 threads: event loop, `__slots__`, arrays and grouping, CSV streaming, Send/Sync, fetch/cancellation, default arguments, validation with TypeScript, TaskGroup, Map/Set, decorators and Promises.
- 8 standalone posts, 37 numbered continuations and 24 discussion messages in context.
- Each thread ends with primary references. Examples with an expected output have executable checks in Python, JavaScript and TypeScript.

The titles and XP illustrate the catalog on the demonstration accounts. They are not evidence of training or certificates. No likes, views, followers, reviews or interactions with real users are fabricated. New passwords are random, independent and never printed. The importer does not send invitations, emails or notifications.

## Incremental publishing

Use the database already configured in `.env.local`. `DATABASE_URL` uses the pooler when available; `DIRECT_URL` is the fallback. To provision new accounts, set `NEXT_PUBLIC_SUPABASE_URL` and a Supabase administrative key in the local environment. Never put those credentials in the repository.

```sh
npm ci
npm run community:seed
```

Without arguments, the command only queries and shows the plan. To apply it:

```sh
npm run community:seed -- --apply
```

The importer checks the reserved names against the exact emails in [demo-profile-assets.json](../prisma/demo-profile-assets.json). A collision with a regular account stops the operation. The PostgreSQL publishing step is one transaction with an advisory lock that serializes imports. Identities are created in Auth before that transaction; if it fails, a new run recognizes the identities already provisioned, without deleting or recreating them.

Posts use `client_id` in the `stacklyst-editorial-v1` namespace; replies have UUIDs derived from the collection, the post and the position. Running it again updates the managed content without multiplying rows, changing the dates of existing posts or deleting external content. The progress of existing accounts is preserved; only new accounts receive the initial illustrative XP. Existing real likes, views and replies are preserved.

The source code also feeds the development seed, but **`prisma db seed` is still destructive**: it clears tables before creating the sample environment. Do not use that command to enrich an existing database.

## Threading

The post is `(1/N)`. Part `(2/N)` is a reply to the post; each following continuation points to the previous one through `parent_id`, with a later time. There are at most five parts: the last one stays within the three levels of replies loaded by the current page. A question from another profile is a separate reply to the post, and the author replies to it; this keeps the conversation out of the numbered sequence.

The dates are spread across the collection. When it runs before the last editorial time defined, the whole sequence is shifted into the past; no future posts are created. The dates stay fixed on the next runs.

## Sources and maintenance

- [Profiles, texts and examples](../prisma/demo-community/content.ts): single editorial source, with references per thread.
- [Persistence and validation](../prisma/demo-community/publish.ts): catalog styles, incremental import and stable IDs.
- [Publishing command](../scripts/publish-demo-community.ts): default plan, Auth provisioning and final check.
- [Development seed](../prisma/seed.ts): uses the same collection after the legacy examples.

```sh
npx vitest run prisma/demo-community/content.test.ts
```

To rehearse the persistence in PostgreSQL, set `RUN_COMMUNITY_DB_TEST=1` and run `prisma/demo-community/publish.database.test.ts` with Vitest. The test publishes twice inside a transaction and rolls everything back at the end; it checks quantities, times, threading and the preservation of posts outside the collection.

The photos use the demonstration URLs from the manifest. An HTTP check confirms availability at publishing time; future availability depends on the provider. GitHub/Discord links are not invented for the new characters.
