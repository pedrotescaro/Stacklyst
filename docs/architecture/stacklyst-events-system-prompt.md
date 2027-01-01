# Stacklyst Events System: Planning, Creation & Participation Architecture

## 1. Product Intent & Problem Statement

Competitive events (Hackathons, Weekly Championships, Workshops and Live Challenges) are one of the central pillars of retention, gamification and hiring on Stacklyst. Currently, the platform has database models (`Event`, `EventParticipant`) and a basic page at `/events`, but the feature does not work for the end user:

1. **No way to create events:** There is no graphical interface (button, form or modal) to create events, which restricts creation to manual scripts or direct API calls.
2. **Ephemeral registration and participation failures:** The user's registration on the events page uses volatile state (`joinedMap` in memory). When the page is reloaded, the registration is visually lost. In addition, `GET /api/events` does not say whether the authenticated user is already registered.
3. **No lifecycle management:** There is no event details screen or modal with rules, schedule, countdown, participants and an option to cancel the registration.
4. **Misaligned access control:** Creation in the backend requires restricted permissions without feedback in the UI for organizers, administrators or partner recruiters.

---

## 2. Protected Surfaces & Design Principles

- **Stacklyst design system:** Keep the dark OLED palette (`#000000`, `var(--color-dd-surface)`, `var(--color-dd-border)`), with a purple/violet accent for competitions and electric blue (`#0083fe`) for global actions.
- **Navigation intact:** The protected sidebar (`Sidebar.tsx`) and the `/events` route must be preserved without breaking existing routes.
- **Accessibility and vector icons:** Emojis must not be used as substitutes for icons; use strictly icons from the `lucide-react` package. Full support for keyboard navigation and screen readers (`aria-*`, `role="dialog"`, `aria-modal`).
- **Security and validation:** Strict validation with `zod` in all API routes, authentication through an active Supabase/Next.js session and sanitization against script injection (XSS).

---

## 3. Data Architecture & Contracts

### 3.1 Existing models in `prisma/schema.prisma`

```prisma
model Event {
  id               String      @id @default(uuid())
  creator_id       String
  company_id       String?
  title            String
  slug             String      @unique
  description      String
  type             EventType   @default(CHALLENGE)
  status           EventStatus @default(UPCOMING)
  banner_url       String?
  min_level        Int         @default(1)
  max_participants Int?
  xp_reward        Int         @default(250)
  start_date       DateTime
  end_date         DateTime
  created_at       DateTime    @default(now())

  creator      User               @relation(fields: [creator_id], references: [id], onDelete: Cascade)
  company      Company?           @relation(fields: [company_id], references: [id], onDelete: SetNull)
  participants EventParticipant[]

  @@index([status, start_date])
}

model EventParticipant {
  id        String   @id @default(uuid())
  event_id  String
  user_id   String
  score     Int      @default(0)
  rank      Int?
  joined_at DateTime @default(now())

  event Event @relation(fields: [event_id], references: [id], onDelete: Cascade)
  user  User  @relation(fields: [user_id], references: [id], onDelete: Cascade)

  @@unique([event_id, user_id])
  @@index([event_id, score(sort: Desc)])
}
```

### 3.2 Extensions to the service (`EventService`)

- Enrich the event listing with the user's context:
  - `is_joined: boolean` (identified through the `user_id` authenticated in the request).
  - `participants_count: number`.
  - `has_slots_available: boolean` (`max_participants ? count < max_participants : true`).
  - `user_can_join: boolean` (`user.total_xp / level >= event.min_level`).

---

## 4. Backend & API Scope

### 4.1 `GET /api/events` (Enriched)

- **Goal:** List events that can be filtered by `status`, `type` and `search`.
- **User identification:** Detect the logged in user through `getAuthUser()` to inject `is_joined: true/false` into each returned event.

### 4.2 `POST /api/events` (Create an event)

- **Authorization:** Users with permission (`ADMIN`, `RECRUITER` or enabled users).
- **Validation with Zod:** Validation of dates (start in the future, end after the start), title (4 to 100 characters), description (at least 20 characters), XP (50 to 5000) and the limit of places.
- **Automatic slug:** Generation of a unique, SEO-friendly slug (`slugify(title) + timestamp`).

### 4.3 `POST /api/events/[id]/participate` (Registration)

- **Business rule validations:**
  1. Event exists and is not closed (`status !== 'COMPLETED'`).
  2. The user's level meets `min_level`.
  3. Participant limit not exceeded.
- **Operation:** `upsert` in the `EventParticipant` table and sending of a confirmation notification.

### 4.4 `DELETE /api/events/[id]/participate` (Cancellation)

- **Goal:** Allow the participant to free their place before the event starts.
- **Operation:** Removal of the `EventParticipant` record.

### 4.5 `GET /api/events/[id]` (Event details)

- Returns detailed data, the sponsor, the full rules and the top 50 participants on the leaderboard.

---

## 5. Frontend & UI/UX Components Scope

### 5.1 Top bar and "Create Event" button

- In the header of `/events`:
  - Highlighted **"Criar Evento" (Create Event)** button (`bg-purple-600 hover:bg-purple-500 text-white rounded-xl`).
  - Available to administrators, recruiters and community organizers.

### 5.2 Event creation modal (`CreateEventModal.tsx`)

- Interactive form in clear steps or tabs:
  1. **General information:** Title, Category (`Hackathon`, `Campeonato`, `Workshop`, `Desafio`), Banner URL.
  2. **Schedule and places:** Start date/time, end date/time, minimum level, maximum number of participants.
  3. **Rewards and rules:** XP reward, description and detailed rules.
- Real-time feedback with instant validation and a loading state.

### 5.3 Interactive event cards (`EventCard.tsx`)

- Dynamic visual indicators:
  - Status badge (`Em Breve`, `Ao Vivo`, `Finalizado`: coming soon, live, finished).
  - Category and XP badge (+250 XP, +500 XP).
  - Capacity bar (`X / Y vagas preenchidas`: places filled).
  - Smart action button:
    - _Not registered:_ `Inscrever-se no evento` (Register for the event)
    - _Registered:_ `Inscrito ✓` (Registered, with a hover to cancel the registration)
    - _No places left:_ disabled with a visual indicator
    - _Insufficient level:_ states the level required

### 5.4 Event details modal (`EventDetailsModal.tsx`)

- Shows the full rules, a countdown, the official sponsor and a live ranking.

---

## 6. Acceptance Criteria

1. Intuitive and responsive interface to create events without having to access the database.
2. Registration and cancellation with real persistence in PostgreSQL through Prisma.
3. Automatic update of places and live counters.
4. Full compatibility with Stacklyst's themes and tokens (dark OLED and competitive purple).
5. 100% typed with TypeScript and 0 linting errors.
