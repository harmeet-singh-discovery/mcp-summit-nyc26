# Linear Clone

A simplified Linear clone built with React, TypeScript, Express, and PostgreSQL.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Docker Compose                        │
├─────────────────┬─────────────────┬─────────────────────────┤
│    Frontend     │     Backend     │        Database         │
│   (React/Vite)  │ (Express/TS)    │      (PostgreSQL)       │
│   Port: 5173    │   Port: 3001    │      Port: 5432         │
├─────────────────┼─────────────────┼─────────────────────────┤
│  - Sidebar      │  - REST API     │  - tickets table        │
│  - Issue List   │  - CRUD routes  │  - UUID primary keys    │
│  - Issue Detail │  - Validation   │  - Auto identifiers     │
│  - Create Modal │  - Error handling                         │
└─────────────────┴─────────────────┴─────────────────────────┘
```

## Features

- **Full CRUD operations** for tickets (create, read, update, delete)
- **Status management**: Backlog, Todo, In Progress, Done, Cancelled
- **Linear-style UI**: Sidebar navigation, issue list grouped by status, issue detail view
- **Create modal**: Quick issue creation with status selection
- **Responsive design**: Works on various screen sizes

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 20+ (for local development)

### Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up --build

# Access the app
open http://localhost:5173
```

### Local Development

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm run dev

# Note: You'll need a PostgreSQL instance running locally
# Update backend/.env with your database credentials
```

## Running Multiple Dev Containers

To run multiple instances without port conflicts, use environment variables:

```bash
# Instance 1 (default ports)
docker-compose up

# Instance 2 (custom ports)
DB_PORT=5433 BACKEND_PORT=3002 FRONTEND_PORT=5174 docker-compose -p linear-clone-2 up

# Instance 3 (different ports)
DB_PORT=5434 BACKEND_PORT=3003 FRONTEND_PORT=5175 docker-compose -p linear-clone-3 up
```

Or create separate `.env` files:

```bash
# .env.dev1
DB_PORT=5432
BACKEND_PORT=3001
FRONTEND_PORT=5173

# .env.dev2
DB_PORT=5433
BACKEND_PORT=3002
FRONTEND_PORT=5174
```

Then run with:
```bash
docker-compose --env-file .env.dev2 -p linear-clone-2 up
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tickets` | List all tickets |
| GET | `/api/tickets/:id` | Get single ticket (by UUID or identifier) |
| POST | `/api/tickets` | Create a ticket |
| PUT | `/api/tickets/:id` | Update a ticket |
| DELETE | `/api/tickets/:id` | Delete a ticket |

### Example: Create a ticket

```bash
curl -X POST http://localhost:3001/api/tickets \
  -H "Content-Type: application/json" \
  -d '{"title": "New feature", "description": "Implement new feature", "status": "todo"}'
```

### Example: Update ticket status

```bash
curl -X PUT http://localhost:3001/api/tickets/MCP-1 \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress"}'
```

## Project Structure

```
.
├── docker-compose.yml       # Docker orchestration
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts         # Express server entry
│       ├── db/
│       │   ├── pool.ts      # PostgreSQL connection pool
│       │   └── migrate.ts   # Database migrations
│       ├── models/
│       │   └── ticket.ts    # TypeScript interfaces
│       └── routes/
│           └── tickets.ts   # CRUD API routes
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.ts
│   ├── index.html
│   └── src/
│       ├── main.tsx         # React entry point
│       ├── App.tsx          # Main app component
│       ├── App.css          # Global styles
│       ├── api.ts           # API client
│       ├── types.ts         # TypeScript types
│       └── components/
│           ├── Sidebar.tsx
│           ├── IssueList.tsx
│           ├── IssueDetail.tsx
│           └── CreateModal.tsx
└── README.md
```

## Technology Stack

- **Frontend**: React 18, React Router, Vite, TypeScript
- **Backend**: Express.js, TypeScript, pg (PostgreSQL client)
- **Database**: PostgreSQL 16
- **Containerization**: Docker, Docker Compose

## Design Decisions

1. **Monorepo structure**: Frontend and backend in the same repository for easier development
2. **No ORM**: Direct SQL queries with pg for simplicity and control
3. **UUID + Sequential identifiers**: UUIDs for internal references, MCP-N for user-facing identifiers
4. **CSS without framework**: Custom CSS matching Linear's design system
5. **Vite proxy**: Development proxy to backend to avoid CORS issues

## Testing CRUD Operations

1. **Create**: Click the green "+" button or "Create issue" in empty state
2. **Read**: View issue list on home page, click any issue to see details
3. **Update**: In issue detail view, click status to change it
4. **Delete**: Hover over issue row and click trash icon, or use delete button in detail view
