# Contributing to Blync

Thank you for your interest in contributing to **Blync**!

## Getting started

Follow the [quick start](README.md#quick-start) in the README, using your own fork. Please use **pnpm**; lockfiles from other package managers are ignored.

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) covers the project structure and the steps for adding a new game.

## Coding Guidelines

- **TypeScript**: All new code must be written in TypeScript with strict mode
- **Naming**:
  - Components: `PascalCase.tsx`
  - Hooks: `useCamelCase.ts`
  - Route directories: `kebab-case` (lowercase)
- **Imports**: Use the `@/` path alias (e.g., `import { siteConfig } from "@/config/site"`)
- **Components**: Prefer server components by default; add `"use client"` only when needed
- **Styling**: Use Tailwind CSS utility classes; avoid inline styles

## Making Changes

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes following the coding guidelines
3. Ensure builds pass: `pnpm build`
4. Ensure linting passes: `pnpm lint`
5. Commit with a clear message: `git commit -m "feat: add new game mode"`
6. Push and open a Pull Request

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation changes
- `style:` — Code style changes (formatting, no logic change)
- `refactor:` — Code restructuring without feature/fix
- `test:` — Adding or updating tests
- `chore:` — Maintenance tasks

## Need Help?

- Open an [issue](https://github.com/NishulDhakar/BlyncWeb/issues) for bugs or feature requests
- Check existing issues before creating new ones

---

Thank you for contributing! 🎮
