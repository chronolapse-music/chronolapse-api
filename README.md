# Chronolapse API

REST API for Chronolapse Music, a platform for music
discovery and personal collection management.

## Project status

Under active development.

## Tech stack

- Node.js
- TypeScript
- Express
- Zod
- Vitest
- Supertest
- ESLint
- Prettier

## Getting started

### Installation

```bash
git clone https://github.com/chronolapse-music/chronolapse-api.git
cd chronolapse-api
npm ci
```

### Environment variables

Create a `.env` file based on `.env.example`.

| Variable | Description             | Default     |
| -------- | ----------------------- | ----------- |
| PORT     | HTTP server port        | 3000        |
| NODE_ENV | Application environment | development |

### Development

```bash
npm run dev
```

### Production build

```bash
npm run build
npm start
```

## Available scripts

| Command              | Description                    |
| -------------------- | ------------------------------ |
| npm run dev          | Start the development server   |
| npm run build        | Compile TypeScript             |
| npm start            | Start the compiled application |
| npm run typecheck    | Check TypeScript types         |
| npm run lint         | Analyze code quality           |
| npm run lint:fix     | Fix linting issues             |
| npm run format       | Format source code             |
| npm run format:check | Check code formatting          |
| npm test             | Run automated tests            |
| npm run test:watch   | Run tests in watch mode        |

## API endpoints

| Method | Endpoint       | Description      |
| ------ | -------------- | ---------------- |
| GET    | /api/v1/health | API health check |

## Roadmap

- [x] API foundation
- [ ] MusicBrainz integration
- [ ] PostgreSQL integration
- [ ] Authentication and authorization
- [ ] Personal music collections
- [ ] Favorites and reviews
- [ ] Collection statistics
- [ ] CI/CD and deployment

## License

MIT

## Author

Diego Zapora
