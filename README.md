# MERN Shop Rating - Starter

This repository contains a starter MERN stack project for an e-commerce-style shop rating website.

Features included:
- React frontend with Tailwind utilities.
- Express + MongoDB backend.
- JWT authentication for Normal Users and Store Owners.
- Admin credentials are read from environment variables (see backend/.env.example).
- Store owners can register with shop info and upload up to 2 images.
- Normal users can add reviews and ratings (1-5). Shop average rating is calculated.
- Simple admin dashboard endpoints to get stats and members.

What you got in the zip:
- /backend
- /frontend

Quick start:
1. Copy `backend/.env.example` to `backend/.env` and fill your MONGO_URI and JWT_SECRET and ADMIN_EMAIL/ADMIN_PASSWORD.
2. Start backend:
   - cd backend
   - npm install
   - npm run dev
3. Start frontend:
   - cd frontend
   - npm install
   - add "proxy": "http://localhost:5000" to frontend/package.json (optional)
   - npm start

This is a well-commented starter. Expand UI, add animations/particles (we included a small particle CSS), secure uploads, and production build configuration as needed.
