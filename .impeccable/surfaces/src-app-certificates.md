---
version: 1
slug: "src-app-certificates"
primary_target: "src/app/certificates"
related_targets:
  [
    "src/components/credentials",
    "src/app/profile/[username]/ProfileContent.tsx",
    "src/app/profile/[username]/page.tsx",
    "src/lib/credentials",
  ]
---

# Verifiable badges and certificates

Mode: Operate. Extension of the existing platform, without creating a new visual identity.

Scope: collection in the Certificates tab of the profile (/profile/[username]?tab=certificates), public record /certificates/[id] and PDF. /certificates redirects to the tab of the signed-in profile. Related: credential components and profile integration. Identity stays in DESIGN.md; purpose and lasting constraints stay in PRODUCT.md.

References confirmed in the brief: professional course badges in the BadgeCert/Cisco style, with shield, ring and ribbon, drawn as vectors. Preserve Inter/Sora, black and white, Electric Blue #0083FE, a main column of up to 720 px and the adjacent sidebar of the existing shell. At the owner's request, Certificates is reached from the profile tabs, after Statistics, with no entry in the sidebar or the mobile menu.

Composition: list of achievements with badge, title, description, text state, progress, criteria in details and actions to continue, verify or download. Search and filters by language/earned; empty state with recovery. Mobile stacks tools and actions without overflow. The person's own profile reuses the full collection; other profiles show only that holder's verified credentials. Statistics group summary, learning, week and progress by language in a separate tab, with no sample badges.

Badge art: original vector logos of Python, JavaScript, TypeScript, Rust, Go and Java from Devicon 2.17.0, with the Stacklyst monogram as a fallback. The light central medallion highlights the logo, surrounded by a thin ring, a shield and discreet laurels; the ribbon names the real milestone. The achievement check and the pending padlock stay separate from the logo. Local vectors and per-instance IDs let the web and the PDF seal share the same art, with no network or icon fonts.

Content: milestones tied to real graded progress (first lesson, sections, course from scratch and practice) for JavaScript, TypeScript, Python, Rust, Go and Java. Dimmed drawing with a padlock when pending; language drawing and confirmation when earned. No emojis, generic boxes or invented levels.

Public record: real holder and course from the record, requirements, date, explicitly estimated workload, ID and SHA-256 hash. Revocation or invalid integrity prevents it from being presented as a valid certificate and blocks the corresponding download. The previous white horizontal PDF layout was preserved, with a centered composition, a small badge in the top right corner, and brand, visual signature provided by the owner and QR code to the public URL in their previous positions. The revision changes only the badge art. Do not describe the visual signature or the hash as a cryptographic signature.

Review evidence: captures of the production build at 1440/1280/390/320 px, light and dark themes, collection and public record, in .tmp/quality/certificates; previews example.png and long-text.png for the PDF. A synthetic fixture and controlled side APIs exercise real components; this does not prove authentication or issuance in production. Independent verdict: ship.

Evidence of the art update: .tmp/credential-logo-qa/report.json records badges, collection and certificate with synthetic fixtures, light/dark themes and widths of 1440/390/320 px, including long texts, revocation and integrity failure. .tmp/credential-logo-qa/baseline-comparison.json compares the normal and long PDFs with the previous layout at 150 dpi: zero different pixels outside the badge area, and the QR code preserved. Build and 53 targeted tests passed; final independent review: ship. This local check does not prove authentication or issuance in production.
