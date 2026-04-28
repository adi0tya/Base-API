# Dynamic API Generator

A full-stack “API Generator” designed to allow users to create REST APIs dynamically without writing backend code. Similar to a simple, lightweight version of Postman combined with a SaaS dashboard.

## Features
- JWT Authentication
- Clean, dark-mode dashboard
- Dynamic API endpoints without hardcoded logic (`/api/live/:collection`)
- Auto-generated Swagger-like documentation for custom endpoints
- Built-in POSTman style tester
- Validation & Data typing

---

## 🚀 Setup Instructions

### 1. Requirements
Make sure you have Node.js and MongoDB installed on your local machine, or a MongoDB Atlas account.

### 2. MongoDB Atlas Guide (Optional)
If you want to use MongoDB Atlas instead of a local database:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free cluster.
2. Under "Database Access", create a user and password.
3. Under "Network Access", allow your IP address (or `0.0.0.0/0` for all).
4. Click "Connect" -> "Connect your application" and copy the connection string.
5. Replace the `<password>` tag with your DB password and place it in the server `.env` file under `MONGODB_URI`.

### 3. Setup Backend (Server)

Open a terminal and navigate to the `server` directory:
```bash
cd api-generator/server
npm install
```

Ensure your `.env` file in `server/.env` looks like this (`.env` was auto-generated for you):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/api-generator
JWT_SECRET=supersecret_jwt_key_that_should_be_in_env
```

Start the backend:
```bash
npm run dev
```
(Server will run on http://localhost:5000)

### 4. Setup Frontend (Client)

Open a new terminal and navigate to the `client` directory:
```bash
cd api-generator/client
npm install
```

Start the frontend:
```bash
npm run dev
```
(Frontend will run on http://localhost:5173 - Check terminal output for exact Vite url)

---

## Architecture Flow

All generated APIs run through a powerful single route controller at `server/src/routes/liveApiRoutes.js`. 
This dynamically reads the requested `collectionName`, validates against the User's defined Data Schema, 
and leverages the raw MongoDB Node.js driver to provide full `GET/POST/PUT/DELETE` methods on-the-fly.

Enjoy building without the backend friction!
