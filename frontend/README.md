# MOTIONFIT frontend

The React and Vite frontend provides authentication, a six-region movement library, shared movement-session screens, session history, progress views, profile management, settings, and the doctor consultation request flow.

## Run locally

Install dependencies with `npm install`, then start the Vite development server with `npm run dev`. The Vite configuration proxies `/api` requests to `http://localhost:5000`; start the backend separately.

## Current integration status

Movement charts display live values only when supplied with real data. Camera tracking, sensor readings, and AI analysis are reserved for future integrations and are not connected in this frontend.

The consultation directory is demo data and is not a list of verified clinicians. Requests and report uploads are saved through authenticated backend routes; email notifications, doctor-side report access, and video appointments are not connected.
