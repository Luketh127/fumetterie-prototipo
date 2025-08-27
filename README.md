# Fumetterie - Prototipo Full-Stack

SPA per fumetterie con:
- Backend: Node.js + Express + MongoDB Atlas, JWT, Socket.IO
- Frontend: React (Vite), Axios, React Router, Material UI, Socket.IO client

## Avvio locale

### 1) Backend
```
cd backend
cp .env.example .env
# modifica MONGO_URI e JWT_SECRET
npm install
npm run dev
```

### 2) Frontend
```
cd frontend
# (opzionale) echo "VITE_API_URL=http://localhost:5000" > .env
npm install
npm run dev
```

Accedi a `http://localhost:5173`.

## Ruoli
- **owner**: può creare/modificare/eliminare post
- **user**: può leggere e commentare

## API principali
- `POST /api/auth/register` { name, email, password, role }
- `POST /api/auth/login` { email, password }
- `GET /api/posts` lista
- `POST /api/posts` (owner) crea
- `GET /api/posts/:id` dettaglio
- `GET /api/comments/post/:postId` lista commenti
- `POST /api/comments/post/:postId` crea commento

## Deploy
- Imposta variabili su Render: `MONGO_URI`, `JWT_SECRET`, `CORS_ORIGIN`
- Backend: web service Node
- Frontend: static site con Vite build
