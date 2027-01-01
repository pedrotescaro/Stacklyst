# Bookmarks

The page uses `PlatformPageShell`, sharing the width of the main column and the right rail with Notifications and Titles. The header follows the toolbar of those pages: a 20 px/750 title on desktop, back and search with 44 px targets, a counter and filters with a blue underline. The list has a single border and internal dividers, without the earlier dashed card in the empty state. Post menus are not clipped by the container.

The Todos (All), Código (Code) and Mídia (Media) filters use the real content of each post. Search includes text, author, language and music metadata. An empty search or filters without results offer an action to return to the collection. The saving order is preserved.

`PostCard` is the only one responsible for the bookmark POST on this page. The callback only hides or restores the item, keeping its position and local edits. The action blocks concurrent clicks while a request is in progress; the button reflects the state confirmed or restored by the parent component. This avoids the duplicate call that toggled the same bookmark twice.

35 tests of Bookmarks, PostCard, the action bar, Notifications and Titles passed. The regression checks a single request when removing, restoring the order after a failure, visual recovery of the marker, filters, search, focus and an empty collection.

The local check in Chrome included 1920 and 1440 px on desktop and 390 and 320 px on small screens, in the light and dark themes. The real references of Notifications and Titles were rendered in the same fixture to compare width and header. There was no horizontal scrolling or gap after the sidebar. The API responses used in the fixture were controlled, including a failure and a new attempt to remove. The accessibility analysis of the new controls identified no violations; warnings of the existing content components about contrast and focus in scrollable code remain.

The temporary fixture is removed before the build and the release. No change to the global layout or to the native app is part of this revision.
