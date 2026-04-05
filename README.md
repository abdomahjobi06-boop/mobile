# Home Services Platform (MVP)

## Overview
A mobile Uber-like platform for Home Services (cleaning, repair, IT help).

Tech stack
- Frontend: Flutter
- Backend: Node.js + Express
- Database: MongoDB
- Authentication: JWT

## Backend setup

1. `cd backend`
2. `npm install`
3. Create `.env` from `.env.example` and set values.
4. `npm run dev` (needs `nodemon`) or `npm start`.

API base: `http://localhost:5000/api`

Routes:
- `POST /api/auth/register` {name,email,password,role}
- `POST /api/auth/login` {email,password}
- `GET /api/service/providers` (user)
- `POST /api/service/requests` (user)
- etc.

## Flutter frontend

1. `flutter create frontend`
2. `cd frontend`
3. `flutter pub get`
4. `flutter run`

## Full source code
- backend/ (Node.js API)
- frontend/ (Flutter app)

## Apk
- `flutter build apk --release`

## Notes
This repo includes MVP backend, and Flutter frontend is generated with basic state + screens (auth, user dashboard, provider dashboard, admin panel).
