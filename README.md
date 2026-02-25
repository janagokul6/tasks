# Tasks Guide

## Projects

Two projects in this workspace:

1. **in-memory-order-mgmt** - Node.js in-momory order system
2. **notes** - Notes app (backend + frontend)

---

## in-memory-order-mgmt

### What it does
- In-memory order management
- CRUD operations
- Order tracking with status

### Implementation
- `index.js` - main logic
- `utils.js` - helpers (debounce, promise utilities)
- Data stored in memory
- No database required

### Run
```
cd in-memory-order-mgmt
node index.js
```

### Testing (Manual)
- Run the script
- Check console output
- Verify order operations work

---

## notes

### What it does
- Create, read, update, delete notes
- Backend API (Express + MongoDB)
- Frontend UI (Next.js)

### Backend

#### Implementation
- `backend/index.js` - Express server
- `backend/Note.js` - MongoDB model
- RESTful API endpoints
- CORS enabled for frontend

#### Run
```
cd notes/backend
npm install
npm start
```

#### Testing (Manual)
- Start backend on port 5000
- Use Postman or curl
- Test `/api/notes` endpoints
- Verify CRUD operations

### Frontend

#### Implementation
- `frontend/` - Next.js app
- Server-side and client components
- Pages: list, create, edit

#### Run
```
cd notes/frontend
npm install
npm run dev
```

#### Access
- Open `http://localhost:3000`
- Test UI with backend running

---

## Quick Start

### Setup All
```
cd in-memory-order-mgmt && node index.js
cd notes/backend && npm install && npm start
cd notes/frontend && npm install && npm run dev
```

### Environment
- Node.js required
- MongoDB for notes backend
- `.env` file for config

### Notes
- Each app runs independently
- Restart clears in-memory data
- Backend must run before frontend
