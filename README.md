<div align="center">
  <img src="public/og-logo.png" alt="Blync Cognitive Games Logo" width="200" height="auto" />
  <h1>Blync – Cognitive Games Platform</h1>
  <p>
    <strong>Practice the game-based aptitude rounds used in campus placements at companies like Capgemini and Cognizant.</strong>
  </p>

  <p>
    <a href="https://www.gamifiedaptitude.com" target="_blank">Live site</a> ·
    <a href="https://github.com/NishulDhakar/BlyncWeb/issues">Report a Bug</a> ·
    <a href="https://github.com/NishulDhakar/BlyncWeb/issues">Request Feature</a>
  </p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /></a>
    <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="License: MIT" /></a>
  </p>
</div>

<hr />

## Features

- **Practice games** for the rounds used in placement assessments: Switch, Grid, Digit, Motion, Inductive and Deductive challenges, plus Cognizant and Accenture rounds.
- **Rules and guides** for each core game, with worked examples.
- **Scores and leaderboards**, streaks and achievements for signed-in users.
- **Accounts** with email or Google sign-in.
- **Admin dashboard** for users, payments, content and support.
- **Practice assistant** that answers questions about the games.

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4, shadcn/ui |
| Animation | Framer Motion |
| Auth | Better Auth |
| Database | PostgreSQL (Supabase) with Drizzle ORM |
| Payments | Razorpay Subscriptions |
| Chatbot | Groq |

## Quick start

You need Node.js 20 or newer, [pnpm](https://pnpm.io) and a PostgreSQL database.

```bash
git clone https://github.com/NishulDhakar/BlyncWeb.git
cd BlyncWeb
pnpm install
cp .env.example .env   # then fill in the values
pnpm db:push           # create the tables
pnpm dev
```

The app runs at [http://localhost:3000](http://localhost:3000). The database and Better Auth values are required. Google sign-in, Razorpay, Groq and SMTP are only needed for the features that use them.

## Project structure

```text
src/
├── app/          # Routes, layouts and API endpoints
├── games/        # Game registry, shared game shell and one folder per game
├── components/   # UI components
├── features/     # Domain logic: auth, scoring, leaderboard, admin
├── data/         # Static content: companies, guides, rules
├── config/       # Site and navigation config
└── lib/          # Database, auth, payments and shared utilities
```

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) explains how the pieces fit together and how to add a game.

## Contributing

We welcome contributions from the community! Whether it's reporting a bug, suggesting a feature, or writing code, your help is appreciated.

Please read our [Contributing Guidelines](CONTRIBUTING.md) to get started on how to submit Pull Requests.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <p>Built with ♥ by <a href="https://www.nishul.dev">Nishul Dhakar</a></p>
  <p>
    <a href="https://twitter.com/nishuldhakar">Twitter</a> •
    <a href="https://github.com/NishulDhakar">GitHub</a>
  </p>
</div>
