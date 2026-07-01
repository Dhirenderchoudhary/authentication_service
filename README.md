# Authentication Service

Authentication Service is a TypeScript API for user registration, sign-in, refresh tokens, logout, email verification, and authenticated profile access.

Maintainer: [Dhirenderchoudhary](https://github.com/Dhirenderchoudhary)

## Tech Stack

- Node.js with TypeScript
- PNPM for package management
- Express for HTTP routing
- PostgreSQL for persistence
- Drizzle ORM and Drizzle Kit for schema management and migrations
- Zod for request validation
- JSON Web Tokens for access, refresh, and email verification tokens
- Nodemailer with Mailtrap transport for verification email delivery

## Requirements

- Node.js 20 or newer
- PNPM
- PostgreSQL
- Mailtrap account and API token

## Installation

```bash
pnpm install
```

## Environment Variables

Copy `.env.example` to `.env` and replace the placeholder secrets.

```bash
cp .env.example .env
```

## Database

Start a local PostgreSQL container:

```bash
docker compose up -d
```

Generate a migration after schema changes:

```bash
pnpm db:generate
```

Apply migrations:

```bash
pnpm db:migrate
```

Open Drizzle Studio:

```bash
pnpm studio
```

Migration files are stored in `migrations/`. The database schema is defined in `src/database/database-schema.ts`.

## Scripts

```bash
pnpm dev       # run the API in watch mode
pnpm start     # run the API once with tsx
pnpm build     # type-check the project
pnpm studio    # open Drizzle Studio
pnpm db:generate
pnpm db:migrate
```

## API Routes

All auth routes are mounted under `/auth`.

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/auth/sign-up` | Create a user and send an email verification link |
| `POST` | `/auth/sign-in` | Sign in and receive an access token |
| `GET` | `/auth/me` | Return the authenticated user |
| `POST` | `/auth/logout` | Clear the stored refresh token |
| `GET` | `/auth/verify-email?token=...` | Verify a user's email address |
| `POST` | `/auth/resend-verification` | Send a new verification email |
| `POST` | `/auth/refresh-token` | Issue a new access token from the refresh cookie |

Health check:

```bash
GET /
```

## Local Development Flow

1. Install dependencies with `pnpm install`.
2. Create `.env` with the required values.
3. Start PostgreSQL with `docker compose up -d`.
4. Apply migrations with `pnpm db:migrate`.
5. Start the API with `pnpm dev`.

## Publishing To GitHub

Initialize Git and connect this project to the public repository:

```bash
git remote add origin git@github.com:Dhirenderchoudhary/authentication-service.git
git push -u origin main
```

## License

MIT License. See [LICENSE](./LICENSE).
