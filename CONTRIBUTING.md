# Contributing to Org Pulse

Thanks for your interest in contributing. This document covers what you need to get started.

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Reporting Issues

- Use [GitHub Issues](https://github.com/dpanshug/org-pulse/issues) to report bugs or request features
- Check existing issues before creating a new one
- Include steps to reproduce for bug reports

## Submitting Changes

1. Fork the repository
2. Create a feature branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes following the coding standards below
4. Run `npm run typecheck` to verify
5. Commit with clear, descriptive messages
6. Push to your fork and open a Pull Request

### Pull Request Guidelines

- Keep PRs focused and reasonably sized
- Describe what the PR does and why
- Reference any related issues
- Ensure the build passes before requesting review

## Development Setup

### Prerequisites

- Node.js 20+
- [Upstream Pulse](../upstream-pulse/) running on port 3000
- [Team Tracker](../team-tracker/) running on port 3001

### Getting Started

```bash
git clone https://github.com/your-username/org-pulse.git
cd org-pulse/backend

cp ../.env.example ../.env
npm install
npm run dev
```

See the [Development Guide](docs/development.md) for project structure, conventions, and how to add new routes.

## Coding Standards

### TypeScript

- Strict mode enabled
- Prefer `const` over `let`; avoid `var`
- Use explicit return types for public functions

### Backend

- Use Fastify for HTTP routes
- Register route groups as Fastify plugins
- Use `SourceError` for source API failures — the global error handler maps them to HTTP status codes
- Always pass `request.id` to client methods for request ID propagation
- Use `fastify.log` / `request.log` for logging, not `console.log`

## License

By contributing, you agree that your contributions will be licensed under the [Apache License 2.0](LICENSE).
