# User API - Take-Home Assignment - Anna Duhovny - duhovny88anna@gmail.com - 6463587259

## Overview

This project is a **take-home assignment** that implements a **RESTful API for storing and retrieving user data** using **TypeScript**, **Express.js**, and **Node.js**. The API provides various ways to query user data and supports creating new users with comprehensive validation.

## Assignment Requirements

The original assignment required:

✅ **Build an API that stores and retrieves user data**
- Create users via POST endpoint
- Retrieve users via GET endpoint

✅ **Allow for various ways to query user data**
- Filter users by city (e.g., fetch all users in "New York")
- Filter by age, pagination support
- Combination of multiple filters

✅ **Allow for the API to create users**
- Full input validation
- Duplicate email prevention
- Required field validation

✅ **Use TypeScript**
- Complete type safety implementation
- Well-defined interfaces and types

## What I Built

### Core Features
- 🔥 **RESTful API** with proper HTTP status codes
- 🔥 **In-memory data storage** for quick development
- 🔥 **Advanced querying capabilities** (city, age, pagination)
- 🔥 **Comprehensive input validation** with detailed error messages
- 🔥 **TypeScript implementation** with full type safety
- 🔥 **Unit tests** covering all core functionality
- 🔥 **Professional error handling** with consistent response format

### API Endpoints

| Method | Endpoint | Description | Query Parameters |
|--------|----------|-------------|------------------|
| `GET` | `/health` | Health check endpoint | None |
| `POST` | `/api/users` | Create a new user | None |
| `GET` | `/api/users` | Get users with filtering | `city`, `age`, `limit`, `offset` |
| `GET` | `/api/users/:id` | Get specific user by ID | None |


## Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **curl** or **Postman** for API testing

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd user-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

You should see:
```
🚀 Server running on port 3000
📍 Health check: http://localhost:3000/health
```

### 4. Verify Installation
Open a new terminal and test the health endpoint:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2025-09-27T20:48:03.095Z",
  "service": "user-api"
}
```

## Complete API Testing Guide:

### Step 1: Create Sample Users

Create three test users to demonstrate all functionality:

```bash
# Create User 1 - John from New York
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","city":"New York","age":30}'

# Create User 2 - Jane from London  
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Smith","email":"jane@example.com","city":"London","age":25}'

# Create User 3 - Bob from New York
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob Johnson","email":"bob@example.com","city":"New York","age":35}'
```

**Expected Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "5bec15e4-7811-401b-b18c-4f7d1becd56e",
    "name": "John Doe",
    "email": "john@example.com", 
    "city": "New York",
    "age": 30,
    "createdAt": "2025-09-27T20:48:03.095Z",
    "updatedAt": "2025-09-27T20:48:03.095Z"
  },
  "message": "User created successfully"
}
```

### Step 2: Retrieve All Users

```bash
curl http://localhost:3000/api/users
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "5bec15e4-7811-401b-b18c-4f7d1becd56e",
      "name": "John Doe",
      "email": "john@example.com",
      "city": "New York",
      "age": 30,
      "createdAt": "2025-09-27T20:48:03.095Z",
      "updatedAt": "2025-09-27T20:48:03.095Z"
    },
    // ... other users
  ],
  "pagination": {
    "total": 3,
    "count": 3,
    "offset": 0,
    "limit": 3
  }
}
```

### Step 3: Query Users by City (Core Requirement)

Filter users by city - this demonstrates the main assignment requirement:

```bash
# Get all users from New York (should return John and Bob)
curl "http://localhost:3000/api/users?city=New%20York"

# Alternative syntax (if your terminal supports spaces)
curl 'http://localhost:3000/api/users?city=New York'
```

**Expected Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "5bec15e4-7811-401b-b18c-4f7d1becd56e",
      "name": "John Doe",
      "city": "New York",
      "age": 30
      // ... other fields
    },
    {
      "id": "e2e4b343-0ec4-46a9-8b42-dbceca05d501", 
      "name": "Bob Johnson",
      "city": "New York",
      "age": 35
      // ... other fields
    }
  ],
  "pagination": {
    "total": 2,
    "count": 2,
    "offset": 0,
    "limit": 2
  }
}
```

### Step 4: Additional Query Options

```bash
# Filter by age
curl "http://localhost:3000/api/users?age=30"

# Pagination  
curl "http://localhost:3000/api/users?limit=2&offset=0"

# Get user by ID (replace with actual ID from Step 1)
curl http://localhost:3000/api/users/5bec15e4-7811-401b-b18c-4f7d1becd56e
```

## Running Tests

### Unit Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode (development)  
npm run test:watch
```


## API Response Format

### Success Response Structure
```json
{
  "success": true,
  "data": { /* ... actual data ... */ },
  "message": "Optional success message",
  "pagination": { 
    "total": 10,
    "count": 5, 
    "offset": 0,
    "limit": 5
  }
}
```

### Error Response Structure
```json
{
  "success": false,
  "error": "Brief error description",
  "details": ["Detailed error messages array"]
}
```

## Design Principles & Architecture

### RESTful Design
- **Standard HTTP methods** - GET, POST with appropriate status codes
- **Resource-based URLs** - `/api/users` follows REST conventions  
- **Consistent response format** - All endpoints return similar JSON structure
- **Proper status codes** - 200, 201, 400, 404, 500 as appropriate


## Production Considerations

For production deployment, consider:

- **Database Integration** - Replace in-memory storage with PostgreSQL/MongoDB
- **Authentication** - Add JWT or session-based authentication  
- **Security** - Rate limiting, input sanitization, CORS configuration
- **Performance** - Database indexing, caching, optimized pagination
- **Monitoring** - Logging, health checks, error tracking



The codebase is ready for extension with additional features like authentication, database integration, or advanced querying capabilities.


**Developed as a take-home assignment showcasing full-stack TypeScript development capabilities.**