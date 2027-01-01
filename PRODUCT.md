# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who want to learn programming, practice problem solving, share knowledge and show technical growth in a social, gamified experience.

## Product Purpose

Stacklyst connects hands-on learning, community and competition. The product lets people explore knowledge, write code, prove solutions and turn technical progress into a visible journey through trails, XP, streaks, badges, a ranking and duels.

In the Trails area, success means quickly finding a relevant skill, understanding its tasks and requirements, practicing code and following the mastery gained without depending on a mandatory linear sequence.

## Positioning

Stacklyst combines a social community for programmers with a shared map of knowledge and graded exercises. Trails are paths recommended by the same graph: mastering a piece of knowledge on one path preserves that progress on the other paths that reuse it.

## Operating Context

- The signed-in experience brings together Feed, Trails, Notifications, Ranking, Duels, Chat, Bookmarks and Profile in one shared navigation.
- Trails let people switch language courses, explore sectors of knowledge, inspect the tasks in each node, start exercises and follow XP, streak, energy and gems.
- The map prioritizes exploration on desktop and keeps a navigable experience on mobile devices.
- Practical exercises separate running public tests from submitting a solution graded with public and hidden tests.

## Capabilities and Constraints

- The knowledge map must not go back to a mandatory linear chain.
- Knowledge, prerequisites, recommended paths, exercises and progress must keep representing real domain data.
- Available nodes can be started even when optional recommendations are not complete; mandatory requirements must stay explicit and rare.
- Hovering or focusing a node must reveal its associated tasks.
- The shared sidebar, its order, its position and its interaction model are protected surfaces.
- The frontend does not run user code with `eval` or `new Function`; grading stays behind the execution service.
- The interface uses vector icons from the existing system, with no emojis as a substitute for icons.

## Brand Commitments

- Product name: Stacklyst.
- Main identity: dark OLED base, Electric Blue `#0083fe`, discreet surfaces and adequate contrast for long programming sessions.
- The experience must balance gamified energy with operational legibility; color communicates sectors, state and progress, not indiscriminate decoration.
- Brand: the robot's winking face, with no background, followed by "Stacklyst" drawn from Onest 800. Use the shared components and the vectors in `public/brand/`.
- Preserve the existing mascot in Trails (the landing page uses the simplified `Bot` version), the main sidebar and the product's shared visual language.

## Evidence on Hand

- `README.md`: declared purpose, positioning, features and visual identity.
- `public/logo.png` and `public/assets/trails/devdeck-robot.png`: existing assets of the product and of the Trails experience.
- `docs/architecture/stacklyst-knowledge-graph-prompt.md`: functional and visual contract of the knowledge map.
- `src/app/trails/TrailMap.tsx`, `src/app/trails/TrailsContent.tsx` and `src/app/trails/TrailResourceBar.tsx`: current implementation of the surface.
- `src/components/Sidebar.tsx` and `src/app/globals.css`: shared navigation and visual tokens.
- There is no permission to invent testimonials, adoption metrics, learning outcomes or partners.

## Product Principles

1. Explore first: knowledge and paths must be understandable without imposing an artificial sequence.
2. Practice to prove: relevant progress comes from writing and grading code, not only from selecting answers.
3. Shared progress: mastery belongs to the knowledge and must count on every related path.
4. Gamification with a purpose: XP, streak, energy and gems guide consistency without competing with the main task.
5. Legible density: the map can be wide and rich, but hierarchy, spacing and states must keep every action identifiable.

## Accessibility & Inclusion

Preserve keyboard navigation, visible focus, accessible labels, adequate contrast, reduced motion and a mobile list alternative to the radial map.
