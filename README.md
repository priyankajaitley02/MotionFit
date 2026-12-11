# MOTIONFIT

MOTIONFIT is a movement-analysis and mobility platform. The current foundation includes account authentication, a six-region movement library, guided movement sessions, saved session history, activity views, profile management, and MongoDB-backed APIs. The consultation workflow uses clearly marked demo doctor profiles and stores user-authorized reports privately in MongoDB. Camera tracking, ESP32/IMU communication, AI/ML analysis, doctor notifications, and video visits are future integrations and are not active.

## Requirements

- Node.js 20 or newer
- MongoDB Atlas or a local MongoDB instance

## Setup

1. Configure the root `.env` using `.env.example`.
2. Install frontend and backend dependencies:
   - `cd frontend && npm install`
   - `cd ../backend && npm install`
3. Start the backend:
   - `cd backend && npm run dev`
4. Start the frontend in another terminal:
   - `cd frontend && npm run dev`
5. Open `http://localhost:5173`.

The backend requires `MONGODB_URI` and `JWT_SECRET`. Movement protocols are inserted automatically on first successful database connection.

## Environment

- `MONGODB_URI`: MongoDB Atlas or local connection string
- `JWT_SECRET`: strong random signing secret
- `PORT`: API port, default `5000`
- `CLIENT_URL`: frontend origin, default `http://localhost:5173`

## Structure

- `frontend/src/pages`: application screens
- `frontend/src/components`: layout, illustrations, and visualization components
- `frontend/src/context`: authentication state
- `frontend/src/services`: API client
- `backend/models`: Mongoose schemas
- `backend/routes`: Express route modules
- `backend/middleware`: authentication and error handling
- `backend/data/demoDoctors.js`: sample-only directory profiles (not verified clinicians)
- `backend/seed`: movement protocol definitions

Consultation report attachments are limited to PDF/JPG/PNG/WEBP and 5 MB per file. File content is stored in private MongoDB documents and served only through authenticated, owner-scoped routes; no public file URLs are created.
