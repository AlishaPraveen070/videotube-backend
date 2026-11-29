
# VideoTube Backend

A backend REST API for a video streaming platform built with Node.js, Express, MongoDB, and Cloudinary.

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express v5
- **Database** — MongoDB with Mongoose v9
- **File Storage** — Cloudinary (images/videos)
- **Authentication** — JWT (Access Token + Refresh Token)
- **File Upload** — Multer
- **Password Hashing** — bcrypt

## Project Structure

```
src/
├── controllers/
│   └── user.controller.js     # User business logic
├── db/
│   └── index.js               # MongoDB connection
├── middlewares/
│   ├── auth.middleware.js      # JWT verification middleware
│   └── multer.middleware.js    # File upload middleware
├── models/
│   └── user.models.js         # User schema
├── routes/
│   └── user.routes.js         # User routes
├── utils/
│   ├── ApiError.js            # Custom error class
│   ├── ApiResponse.js         # Standard response class
│   ├── asyncHandler.js        # Async error wrapper
│   └── cloudinary.js          # Cloudinary upload utility
├── app.js                     # Express app setup
└── index.js                   # Entry point
```

## API Endpoints

All routes are prefixed with `/api/v1/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register a new user |
| POST | `/login` | No | Login user |
| POST | `/logout` | Yes | Logout user |
| POST | `/refresh-token` | No | Refresh access token |
| POST | `/change-password` | Yes | Change current password |
| GET | `/current-user` | Yes | Get logged in user details |
| PATCH | `/update-account` | Yes | Update account details |
| PATCH | `/avatar` | Yes | Update user avatar |
| PATCH | `/cover-image` | Yes | Update cover image |
| GET | `/c/:username` | Yes | Get user channel profile |
| GET | `/history` | Yes | Get watch history |

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB Atlas account
- Cloudinary account

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd learning-project
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory using `.env.sample` as reference
```bash
PORT=8000
MONGODB_URI=<your-mongodb-uri>
CORS_ORIGIN=*
ACCESS_TOKEN_SECRET=<your-access-token-secret>
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=<your-refresh-token-secret>
REFRESH_TOKEN_EXPIRY=10d
CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
```

4. Run the development server
```bash
npm run dev
```

Server will start at `http://localhost:8000`

## User Model

| Field | Type | Required |
|-------|------|----------|
| username | String | Yes |
| email | String | Yes |
| fullName | String | Yes |
| avatar | String (Cloudinary URL) | Yes |
| coverImage | String (Cloudinary URL) | No |
| password | String (hashed) | Yes |
| refreshToken | String | No |
| watchHistory | ObjectId[] (ref: Video) | No |

## Authentication

- On login, both an **access token** (1d) and **refresh token** (10d) are issued
- Access token is sent via `Authorization: Bearer <token>` header or cookie
- Refresh token is used to generate a new access token when it expires
- Tokens are stored as HTTP-only cookies

## Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 8000) |
| MONGODB_URI | MongoDB connection string |
| CORS_ORIGIN | Allowed CORS origin |
| ACCESS_TOKEN_SECRET | Secret for signing access tokens |
| ACCESS_TOKEN_EXPIRY | Access token expiry (e.g. 1d) |
| REFRESH_TOKEN_SECRET | Secret for signing refresh tokens |
| REFRESH_TOKEN_EXPIRY | Refresh token expiry (e.g. 10d) |
| CLOUDINARY_CLOUD_NAME | Cloudinary cloud name |
| CLOUDINARY_API_KEY | Cloudinary API key |
| CLOUDINARY_API_SECRET | Cloudinary API secret |

## Dev Dependencies

- **nodemon** — Auto-restart server on file changes
- **prettier** — Code formatting
