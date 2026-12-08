# MOTIONFIT

MOTIONFIT is a full-stack movement-assessment and rehabilitation-monitoring workspace. This foundation includes authentication, exercise protocols, guided workflow screens, assessment records, progress views, profile management, and MongoDB-backed APIs. It deliberately excludes ESP32 hardware communication and AI/ML predictions.

## Requirements

- Node.js 20 or newer
- MongoDB Atlas or a local MongoDB instance

## Setup

1. Configure `/.env` using `/.env.example`.
2. Install frontend and backend dependencies:
   - `cd frontend && npm install`
   - `cd ../backend && npm install`
3. Start the backend:
   - `cd backend && npm run dev`
4. Start the frontend in another terminal:
   - `cd frontend && npm run dev`
5. Open `http://localhost:5173`.

The backend requires `MONGODB_URI` and `JWT_SECRET`. Exercise protocols are inserted automatically on first successful database connection.

## Environment

- `MONGODB_URI`: MongoDB Atlas or local connection string
- `JWT_SECRET`: strong random signing secret
- `PORT`: API port, default `5000`
- `CLIENT_URL`: frontend origin, default `http://localhost:5173`

## Structure

- `frontend/src/pages`: application pages
- `frontend/src/components`: layout and shared components
- `frontend/src/context`: authentication state
- `frontend/src/services`: API client
- `backend/models`: Mongoose schemas
- `backend/routes`: Express route modules
- `backend/middleware`: authentication and error handling
- `backend/seed`: shared exercise protocol definitions
