# Northstar User Management

A production-oriented Angular user directory built with NgRx and a local `json-server` REST API.

## Technology

- Angular 16 with reactive forms and route protection
- NgRx Store, Effects, actions, reducers, and selectors
- `json-server` for local CRUD endpoints
- Responsive, accessible CSS interface with desktop and mobile layouts

## Start the application

Install packages once:

```bash
npm install
```

Start the mock API in one terminal:

```bash
npm run api
```

Start the Angular application in a second terminal:

```bash
npm start
```

The frontend uses the users API at `http://localhost:3000/users`. Mock credentials are `admin` / `admin123`. Invalid credentials show an error without navigating.

## Commands

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```

## Architecture

- `src/app/auth`: Login UI, session actions/reducer/effects/selectors, and route guard.
- `src/app/users`: User domain model, API service, NgRx CRUD state, and the directory dashboard.
- `db.json`: Seed records for the local REST API.

Authentication is intentionally mocked for this assignment. The authentication effect persists the active username in browser storage and the route guard protects the people directory. User commands flow through NgRx actions and effects; the service is the only layer that performs HTTP requests.
