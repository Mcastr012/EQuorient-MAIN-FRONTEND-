# EQuorient

AI-powered EQ coaching platform for high-performing leaders.

## Project Structure

```
EQuorient/
├── src/                    # Express server (TypeScript)
│   ├── config/             # Database & environment config
│   ├── controllers/        # Request handlers (thin, Zod-validated)
│   ├── middleware/         # asyncHandler, errorHandler
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API route definitions
│   ├── services/           # Business logic (scoring, AI chat)
│   ├── types/              # Shared TypeScript interfaces
│   ├── utils/              # createError, scoringConstants
│   ├── docs/               # openapi.json (source of truth)
│   ├── app.ts              # Express app (middleware + routes)
│   └── server.ts           # Entry point
├── client/                 # React frontend (Vite + TypeScript)
│   ├── src/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts      # Proxies /v1 and /health to :1337 in dev
│   ├── tsconfig.json
│   └── package.json
├── dist/                   # Compiled server output (gitignored)
├── package.json            # Root: server deps + orchestration scripts
├── tsconfig.json           # Server TypeScript config
└── .env                    # Environment variables (gitignored)
```

## How It Works: MERN + React

EQuorient is built on the **MERN stack** — a set of four technologies that together handle everything from storing data to rendering the UI:

| Letter | Technology | Role |
|--------|-----------|------|
| **M** | MongoDB | Database — stores users, conversations, and EQ scores as flexible JSON-like documents |
| **E** | Express | Web framework — defines the API routes and handles HTTP requests on the server |
| **R** | React | UI library — renders the frontend in the browser as a tree of reusable components |
| **N** | Node.js | JavaScript runtime — the engine that runs Express (and the whole server) outside of a browser |

### The client/server split

The application is divided into two halves that communicate over HTTP:

**Server (`src/`)** — runs on Node.js, never visible to the end user. It owns the database, enforces business logic (EQ scoring, AI chat), and exposes a REST API at `/v1/*`. It does not render HTML — it only sends and receives JSON.

**Client (`client/`)** — a React app that runs entirely in the user's browser. It fetches data from the API and renders the UI. It has no direct access to the database.

In development, these run as two separate processes (server on port 1337, Vite dev server on port 5173). In production, Express compiles and serves the React app as static files, so a single process handles both.

### The React model

React builds UIs out of **components** — JavaScript functions that return HTML-like syntax (JSX). When data changes (e.g., a new chat message arrives), React efficiently re-renders only the parts of the page that depend on that data, rather than reloading the whole page. This makes the app feel fast and responsive.

The typical data flow looks like this:

```
User clicks button
  → React component calls fetch('/v1/chat', ...)
  → Express route receives the request
  → Controller validates input, calls service
  → Service calls OpenAI + saves to MongoDB
  → JSON response sent back
  → React updates the component with the new message
```

### TypeScript throughout

Both the server and client are written in **TypeScript**, a typed superset of JavaScript. Types catch bugs at compile time (before the code runs) and serve as built-in documentation — if a function expects a user object with an `email` field, TypeScript will error immediately if you pass something else.

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key (for chat features)

## Setup

1. Install all dependencies:
   ```bash
   npm run install:all
   ```

2. Copy and configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env`:
   ```
   PORT=1337
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/equorient
   CORS_ORIGIN=http://localhost:5173
   OPENAI_API_KEY=your_key_here
   JWT_ACCESS_SECRET=any-random-string-for-dev
   JWT_REFRESH_SECRET=another-random-string-for-dev
   ```
   The JWT secrets can be any string locally — they just need to be long, random, and secret in production.

## Development

Run the server and client in separate terminals:

```bash
# Terminal 1 — Express API (hot-reload)
npm run dev

# Terminal 2 — React frontend (Vite)
npm run client:dev
```

- API: http://localhost:1337
- Frontend: http://localhost:5173
- Swagger UI: http://localhost:1337/api-docs

## Production Build

```bash
npm run build   # compiles server → dist/ and client → client/dist/
npm start       # serves API + React from one process
```

In production, Express serves the built React app at `/` and the API at `/v1/*`.

## Authentication

The API uses **JWT-based auth**: a short-lived access token (15 min) sent as a `Bearer` header, and a long-lived refresh token (7 days) stored in an httpOnly cookie.

### Dev workflow

**1. Register**
```bash
curl -X POST http://localhost:1337/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","username":"yourname","password":"yourpassword"}'
```

**2. Login — get your access token**
```bash
curl -X POST http://localhost:1337/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"yourpassword"}'
# Response includes { data: { accessToken, user } }
# The refresh token is set automatically as an httpOnly cookie
```

**3. Call protected endpoints**
```bash
curl http://localhost:1337/v1/users/<userId> \
  -H "Authorization: Bearer <accessToken>"
```

**4. Refresh an expired access token**
```bash
curl -b cookies.txt -X POST http://localhost:1337/v1/auth/refresh
# Returns a new { data: { accessToken } }
```

**5. Logout**
```bash
curl -b cookies.txt -X POST http://localhost:1337/v1/auth/logout
```

### Swagger UI

Open http://localhost:1337/api-docs, click **Authorize**, and paste your access token. All protected endpoints will then include the `Bearer` header automatically.

---

## API Endpoints

All API endpoints are prefixed with `/v1`.

### Auth (public)
- `POST /v1/auth/register` — Create account
- `POST /v1/auth/login` — Login, receive access token + refresh cookie
- `POST /v1/auth/refresh` — Exchange refresh cookie for new access token
- `POST /v1/auth/logout` — Clear refresh cookie

### Users (protected)
- `GET /v1/users/:userId` — Get user
- `PUT /v1/users/:userId/profile` — Update profile + recalculate EQ scores

### Conversations (protected)
- `POST /v1/conversations` — Create conversation
- `GET /v1/conversations/:conversationId` — Get conversation with messages
- `DELETE /v1/conversations/:conversationId` — Delete conversation
- `GET /v1/conversations/user/:userId` — List user's conversations

### Chat — AI (protected)
- `POST /v1/chat` — Send message, get AI coaching response

### Health
- `GET /health` — Health check
