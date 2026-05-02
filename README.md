# OpsFlow Debug Practice System

This is a medium-size intentionally buggy full-stack project for debugging practice.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express

## Modules

- Authentication
- Dashboard summary metrics
- Order management
- Inventory monitoring
- Incident tickets

## Run Project

1. Backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`
2. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

Frontend default URL should be `http://localhost:5173`.
Backend API URL is `http://localhost:5000`.

## Bug Notes

- This project intentionally includes debugging challenges in both frontend and backend.
- The bug details document is generated as `Debug-Practice-Bug-List.docx`.
- To regenerate document:
  - `npm install`
  - `npm run bugdoc`
