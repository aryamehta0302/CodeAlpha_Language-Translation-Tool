# CodeAlpha — Language Translation Tool

Comprehensive, local-first language translation web app with a React/Vite client and a Node.js/TypeScript server. The project provides a clean UI for entering text, selecting source/target languages, and receiving translations via an internal translator service (pluggable adapter for external APIs).

## Key Features
- Translate text between languages with single-click actions.
- Select source and target languages from a curated list.
- Translation history and reusable result cards.
- Clean, responsive UI built with React + Tailwind.
- Type-safe server implementation in TypeScript, with clear API routes.

## Tech Stack
- Client: React (TSX/JSX), Vite, TailwindCSS
- Server: Node.js, Express, TypeScript (server/src)
- Dev tools: ESLint, Prettier, Vite

## Repository Structure

- `client/` — front-end application (Vite + React)
  - `src/components/` — reusable React components
  - `src/services/apiService.ts` — client-side API helper

- `server/` — backend service
  - `src/controllers/translateController.ts` — HTTP controller
  - `src/services/translatorService.ts` — translation logic / adapter
  - `routes/translateRoutes.ts` — route definitions

- `README.md` — this file
- `PRD.md` — product requirements document

## Quickstart (Development)

Prerequisites
- Node.js 18+ (or latest LTS)
- npm or yarn

1. Install dependencies for client and server

```bash
cd client
npm install
cd ../server
npm install
```

2. Run server in dev mode

```bash
cd server
npm run dev
# (or `npm run start:dev` depending on scripts)
```

3. Run client in dev mode

```bash
cd client
npm run dev
```

4. Open the app in the browser (usually `http://localhost:5173` for Vite).

## Configuration

- Client: env vars (if any) live in `.env` or `vite` config. Typical entries:
  - `VITE_API_BASE_URL` — base URL of the server (e.g., `http://localhost:3000`)

- Server: use `.env` or OS env vars. Typical entries:
  - `PORT` — server port (default 3000)
  - `TRANSLATOR_API_KEY` — optional key for external translation provider

## API Endpoints (overview)

- `POST /api/translate` — translate text
  - request JSON: `{ "source": "en", "target": "es", "text": "Hello" }`
  - response JSON: `{ "translatedText": "Hola", "detectedSource": "en" }`

- `GET /api/languages` — returns supported language list

See `server/src/routes/translateRoutes.ts` and `server/src/controllers/translateController.ts` for implementation and validation details.

## Architecture & Flow

1. User types text into the client `TranslationPanel` and selects languages.
2. Client calls `apiService.post('/api/translate', payload)`.
3. Server controller validates the request and delegates to `translatorService`.
4. `translatorService` runs the configured adapter (internal logic or external API) and returns the result.
5. Server responds to client with translated text; client renders `TranslationResult` and stores history locally (or via server if implemented).

## Development Notes
- Core translation logic is centralized in `server/src/services/translatorService.ts` — make adapters pluggable for swappable providers.
- Keep UI components small and focused: `TranslatorCard`, `TranslationPanel`, `LanguageSelector`.
- Use `client/src/utils/helpers.ts` for small shared utilities (debounce, formatting).

## Testing

- Add unit tests for critical server logic (`translatorService`) and validation.
- Use React Testing Library / Vitest for client components.

## Deployment

- Build client: `cd client && npm run build`
- Build server: transpile TypeScript to JS (if needed) or run via `ts-node` for serverless environments.
- Host the client on static hosting (Netlify, Vercel, Azure Static Web Apps) and the server on any Node host (Heroku, Azure App Service, container).

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Add tests where appropriate.
4. Open a pull request with a description of changes.

## Where to Look in Code
- Client entry: `client/src/main.jsx` / `client/src/App.tsx`
- Important components: `client/src/components/TranslatorCard.tsx`, `TranslationPanel.tsx`
- Server entry: `server/src/server.ts`
- Translation core: `server/src/services/translatorService.ts`

## Contact
If you need help, open an issue or contact the maintainer listed in `package.json`.

---
Created: May 28, 2026
# AI Language Translation Tool 🌐

# CodeAlpha Language Translation Tool

Full-stack language translation app with a React/Vite client and an Express/TypeScript server backed by the Microsoft Azure Translator API.

## Overview

The client provides a clean translation workspace with language selection, translation history, and result cards. The server exposes a small JSON API that validates requests and forwards them to Azure Translator.

## Features

- Translate text between source and target languages.
- Auto-detect the source language when `from` is omitted.
- View a health check endpoint for backend availability.
- Use a responsive UI built with React, Vite, and Tailwind CSS.
- Keep the translation logic isolated in the server service layer.

## Tech Stack

- Client: React 18, TypeScript, Vite, Tailwind CSS, Axios
- Server: Node.js, Express, TypeScript, Axios, CORS, dotenv

## Repository Structure

- `client/` - React frontend
- `server/` - Express backend
- `README.md` - project overview and setup
- `PRD.md` - product requirements

## Prerequisites

- Node.js 18 or newer
- npm
- An Azure Translator subscription key

## Setup

Install dependencies in both apps:

```bash
cd client
npm install
cd ../server
npm install
```

Create a `server/.env` file with the backend values:

```env
TRANSLATOR_KEY=your_azure_translator_key
TRANSLATOR_REGION=global
TRANSLATOR_ENDPOINT=https://api.cognitive.microsofttranslator.com
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Create a `client/.env` file if you want to override the API base URL:

```env
VITE_API_URL=http://localhost:5000
```

## Run Locally

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

The backend listens on `http://localhost:5000` by default and Vite usually serves the frontend on `http://localhost:5173`.

## Scripts

Client:

- `npm run dev` - start the Vite dev server
- `npm run build` - type-check and build for production
- `npm run lint` - run ESLint
- `npm run preview` - preview the production build

Server:

- `npm run dev` - run the server with live reload
- `npm run build` - compile TypeScript
- `npm run start` - run the compiled server

## API

Health check:

```http
GET /api/health
```

Translate text:

```http
POST /api/translate
```

Request body:

```json
{
  "text": "Hello",
  "from": "en",
  "to": "es"
}
```

Response:

```json
{
  "success": true,
  "translatedText": "Hola"
}
```

## Environment and Git Hygiene

- `.env` files are intentionally ignored and should not be committed.
- `node_modules/`, build output, and editor cache folders are ignored.
- Lockfiles are kept so dependency installs stay reproducible.

## Deployment Notes

- Build the client with `cd client && npm run build`.
- Build the server with `cd server && npm run build`.
- Set `FRONTEND_URL` to the deployed frontend origin in production.

MIT License - feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check GitHub issues

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Azure Translator API](https://learn.microsoft.com/en-us/azure/cognitive-services/translator)

---

Built with ❤️ as a production-ready full-stack application demonstrating modern web development best practices.
