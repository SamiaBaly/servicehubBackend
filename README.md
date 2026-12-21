# ServiceHub – Backend API

The backend of ServiceHub provides RESTful APIs for authentication, user management, service management, bookings, reviews, and support operations.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- CORS
- bcrypt

## Features

### Authentication
- User registration
- User login
- JWT authentication
- Role-based authorization

### Customer Operations
- Access customer dashboard
- Browse services
- Save services
- Create and manage bookings
- Submit reviews and ratings
- Manage profile and settings
- Submit support requests

### Provider Operations
- Manage provider profile
- Create, update and delete services
- Manage customer bookings
- Update booking statuses
- Access provider dashboard

### Admin Operations
- Manage users
- Manage providers
- Approve and manage services
- Manage bookings
- Manage support requests
- Manage platform settings

## User Roles

| Role | Permissions |
|---|---|
| CUSTOMER | Browse services and manage bookings |
| PROVIDER | Manage services and bookings |
| ADMIN | Manage the entire platform |

## Installation

### 1. Navigate to Backend

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the backend root directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual configuration.

### 4. Run Development Server

```bash
npm run dev
```

If your project uses a different development script, use the corresponding script from `package.json`.

Backend server:

http://localhost:5001

API base URL:

http://localhost:5001/api

## API Overview

The backend provides RESTful endpoints for:

- Authentication
- Users
- Services
- Bookings
- Reviews
- Saved Services
- Dashboard Statistics
- Support

## Project Structure

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── ...
├── index.js
├── package.json
└── vercel.json
```

## Database

ServiceHub uses MongoDB as its database and Mongoose for data modeling and database operations.

Database name: `servicehub_db`

## Security

- JWT-based authentication
- Role-based access control
- Password hashing
- Protected API routes
- Environment-based secret management

## Deployment

The backend is configured for deployment on Vercel.

Configure the following production environment variables in Vercel:

- `MONGO_URI`
- `JWT_SECRET`

## Important Notes

- Never commit `.env` files.
- Never expose MongoDB credentials or JWT secrets.
- The frontend requires the backend API to access application data.

## Project Information

**Project:** ServiceHub – Local Service Booking & Management Platform  
**Type:** Backend REST API  
**Runtime:** Node.js

**ServiceHub – Making Everyday Life Easier.**