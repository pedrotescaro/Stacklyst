# Contributing to Stacklyst

Thank you for helping. This guide covers how to report a problem, suggest an idea and send a change.

## Report a bug

[Open an issue](https://github.com/pedrotescaro/Stacklyst/issues/new/choose) with the **Bug report** template. Include the steps to reproduce it, what you expected, what happened instead, your browser and system, and any relevant error message.

## Suggest an idea

Use the **Feature request** template. Explain the problem first, then how you imagine it working and what you do today. For a large change, wait for an answer before writing the code.

## Set up your machine

Follow [Run it locally](README.md#run-it-locally).

## Code style

- **Prettier:** two spaces, single quotes and semicolons. `npm run format` formats the whole project.
- **ESLint:** the code has to pass without errors.
- **Pre-commit:** Husky and lint-staged check every commit.
- **Text on the screen:** every sentence needs a Portuguese and an English version.

## Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), in English:

- `feat(feed):` a new feature
- `fix(duels):` a bug fix
- `docs(readme):` documentation
- `style(profile):` formatting or visual changes that keep the behavior
- `refactor(auth):` code changes that neither fix a bug nor add a feature
- `test(trails):` tests
- `ci(workflows):` CI and CD

## What we do not accept

- Code that breaks the lint or the build
- Commits with generic messages, such as "adjustments" or "fix"
- Real credentials or API keys
- Changes in scope that were not discussed in an issue
- Very large pull requests without a clear description

## Review

1. Create a branch: `git checkout -b feat/feature-name` or `git checkout -b fix/bug-name`.
2. Check that `npm run typecheck`, `npm run lint`, `npm test` and `npm run build` pass.
3. Open a pull request with the template.
4. Wait for CI and for a review from at least one maintainer.
