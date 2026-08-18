# Course Manager Client

A modern Angular + TypeScript client for managing courses through a REST API. This repository is the frontend half of the Course Manager portfolio project and demonstrates component-based UI development, typed API integration, forms, testing, and CI.

## Highlights

- Angular 20 with standalone application configuration
- TypeScript-first component and service design
- REST integration with the ASP.NET Core Course Manager API
- Course listing and management workflows
- Unit-test scaffolding with Jasmine/Karma
- Automated build/test workflow with GitHub Actions
- Ionic UI packages available for responsive/mobile-oriented UI work

## Architecture

```text
src/app/
├── components/     UI and feature components
├── services/       HTTP/API integration
├── app.config.ts   application providers
├── app.routes.ts   route configuration
└── app.ts           root application component
```

The client keeps HTTP concerns in services and presentation/interaction concerns in components. This keeps API integration reusable and makes UI behavior easier to test and evolve.

## Related backend

The API is maintained separately:

**Course Manager API:** https://github.com/IttyHo/CourseManager-server

The backend uses ASP.NET Core, Entity Framework Core, SQL Server, explicit request/response contracts, validation, Swagger/OpenAPI, and CI.

## Local development

### Prerequisites

- Node.js 20+
- npm
- Angular CLI 20 (optional; npm scripts work without a global install)
- Course Manager API running locally

### Install and run

```bash
npm ci
npm start
```

Then open `http://localhost:4200`.

### Build

```bash
npm run build
```

### Test

```bash
npm test
```

## Engineering focus

This project is intentionally small enough to review quickly. The focus is on clear TypeScript, separation between UI and API access, maintainable Angular structure, and demonstrating end-to-end ownership alongside the companion .NET backend.
