# Request Management System

A full-stack Request Management System built using Next.js, TypeScript, and Tailwind CSS.

## Features

- Create new requests.
- View all requests.
- Submit requests.
- Approve or reject submitted requests.
- Cancel draft or submitted requests.
- Validate request data using Zod.
- Enforce workflow transition rules.
- Display request status and creation date.

## Tech Stack

- Next.js 16
- TypeScript
- React
- Tailwind CSS
- Zod
- REST API
- In-memory storage

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd prewise-assignment
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in your browser.

## Request Workflow

| Current Status | Action | New Status |
|---|---|---|
| Draft | Submit | Submitted |
| Draft | Cancel | Cancelled |
| Submitted | Approve | Approved |
| Submitted | Reject | Rejected |
| Submitted | Cancel | Cancelled |

## API Endpoints

### 1. Create Request

`POST /api/requests`

Creates a new request.

Example:

```json
{
  "title": "Website Development Request",
  "description": "We need a new company website."
}
```

### 2. Get All Requests

`GET /api/requests`

Returns all available requests.

### 3. Update Request Status

`PATCH /api/requests/:id`

Example:

```json
{
  "status": "Submitted",
  "role": "Creator"
}
```

Supported status values:
- Submitted
- Approved
- Rejected
- Cancelled

## Validation and Permissions

- Title must contain at least 3 characters.
- Description must contain at least 10 characters.
- Creator can submit or cancel requests.
- Reviewer can approve or reject submitted requests.
- Invalid status transitions are rejected by the backend.

**Demo limitation:** This assignment uses mock roles supplied by the client and does not implement real user authentication. Requests are stored in memory and reset when the server restarts.

## Project Structure

```text
prewise-assignment/
├── app/
│   ├── api/
│   │   └── requests/
│   │       ├── [id]/
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   ├── store.ts
│   ├── validation.ts
│   └── workflow.ts
├── types/
│   └── request.ts
└── README.md
```

## Testing

Run lint:

```bash
npm run lint
```

Run production build:

```bash
npm run build
```

---

Developed as a Full Stack Engineer take-home assignment for Prewise Digital.