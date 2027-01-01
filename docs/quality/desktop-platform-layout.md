# Page layout on desktop

The whole set of navigation, content and right column is centered from 768 px. The sidebar touches the content, without an automatic margin between the two dividers. The right column preserves the padding of its panels. The maximum width limits expansion on large monitors and at reduced zoom.

| Viewport in CSS px | Navigation | Available content | Maximum of the set |
| ------------------ | ---------- | ----------------- | ------------------ |
| 768–1279           | 76 px      | 720 px            | 796 px             |
| 1280–1535          | 250 px     | 1100 px           | 1350 px            |
| 1536 or more       | 265 px     | 1100 px           | 1365 px            |

When the viewport is smaller, the set shrinks to the available width. Conversations, settings, avatar and duel details use `dd-platform-shell--workspace`, with up to 1100 px of content also at intermediate widths, to preserve the side by side panels.

The dimensions belong to `src/app/globals.css`. Each page uses `dd-platform-body` on the wrapper next to the Sidebar and `dd-platform-main` on the column that fills the remaining space. A main that is already a direct sibling of the Sidebar can use both classes. Components do not need fixed horizontal offsets. The shell receives no transform, filter or new overflow that would change the behavior of dialogs and sticky elements.

The contract is applied in Feed, Ranking, Profile, Titles, Notifications, Bookmarks, post details, Explore, Communities and their details, Settings, Conversations, Avatar, Duels and their details, Trails and Mundinho. The administration, evaluations, events, jobs, evaluator application and recruiting pages inherit the same behavior from `PlatformPageShell`. The loading states of the routes that already had that shell also share its dimensions. Public interfaces and the independent exercise screens keep their own centered layouts.

All new frame rules start at 768 px. The classes and rules for mobile navigation, safe areas, tools and panels below that breakpoint are preserved.

## Check

The full suite passed with 1169 tests and 44 skipped tests. ESLint finished without errors; the project's existing warnings remain.

The local check uses real components from Feed, `PlatformPageShell`, Profile, Duels, Trails, Explore and Communities, plus a reproduction of the Conversations wrappers. The API responses in that fixture are controlled. This validates local distribution and interaction, without claiming an authenticated production session or a real Spotify query.

33 distribution scenarios were checked: eight surfaces at 390, 1024 and 1920 px, plus the Feed at 767, 768, 1279, 1280, 1440 and 1536 px and at viewports equivalent to 75%, 65% and 125% zoom of a 1920 px screen. There was no gap between sidebar and content, internal leftover space after the columns or horizontal scrolling. The outer margins are measured against the effective width of the body, discounting the scrollbar's reserved space. In the mobile scenarios, removing the new frame classes did not change the geometry of the elements. The fixture was removed after the check.
