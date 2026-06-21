# TODO

## Step 1: Create project scaffolding
- Create `server/` (Node.js + Express)
- Create `client/` (React)

## Step 2: Backend implementation
- User registration endpoint
- User login endpoint (JWT issuance)
- JWT middleware (protected routes)
- CRUD endpoints for blog posts (create/update/delete)
- Data storage (SQLite via Prisma)

## Step 3: Frontend implementation
- Registration + login pages
- JWT storage (localStorage) and auth header injection
- Protected routes (React Router)
- Blog post list/create/edit/delete UI

## Step 4: Integration
- Configure API base URL in client
- Verify flows: register → login → access protected routes → CRUD posts

## Step 5: Run locally
- Provide commands to start backend and frontend
- Verify CORS

## Step 6: Deployment (online)
- Deploy backend (Render/Railway/Fly.io)
- Deploy frontend (Vercel/Netlify)
- Configure env vars (JWT secret, DB URL, CORS)

## Step 7: Final verification
- Smoke test all endpoints and protected routes

