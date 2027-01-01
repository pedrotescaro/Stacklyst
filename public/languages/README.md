# Language logos

The JavaScript, TypeScript, Python, Rust, Go and Java vectors used in the badges come from the original SVGs of Devicon 2.17.0, already installed in the project. The MIT license is in [LICENSE-devicon](./LICENSE-devicon).

`src/lib/credentials/language-logos.ts` keeps a static copy of the drawings so the interface and the PDF share the same art, with no network, icon fonts or asset reads in the browser. The Go wordmark preserves the original paths and crops only the empty space of the viewBox. The other drawings preserve the original viewBox. Gradient IDs get their own prefix in each badge.

The badge without a language uses the existing monogram from `public/brand/monogram.svg`. The logos identify the content of the achievement; they do not indicate a partnership with or endorsement by the projects represented.
