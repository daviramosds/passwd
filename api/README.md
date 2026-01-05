# Password Manager API

Backend API for a secure password manager built with Node.js, Express, TypeScript, and Prisma.

## 🔐 Features

- **Secure authentication** with bcrypt and JWT
- **AES-256-GCM encryption** for stored passwords
- **Complete CRUD** for password management
- **Password search** functionality
- **TypeScript** for type safety
- **Prisma ORM** for database access
- **Data validation** with express-validator

## 🚀 Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy the `.env.example` file to `.env` and configure the variables:

```bash
cp .env.example .env
```

Edit the `.env` file with your settings:

```env
# Database - Configure with your PostgreSQL credentials
DATABASE_URL="postgresql://user:password@localhost:5432/passwd_db?schema=public"

# JWT - Generate a strong secret key
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Encryption - 32-character key for AES-256
ENCRYPTION_KEY="your-32-character-encryption-key-here"

# Server
PORT=3001
NODE_ENV="development"

# CORS
ALLOWED_ORIGINS="http://localhost:5173"
```

### 3. Configure PostgreSQL database

Make sure you have PostgreSQL installed and running.

Create a database:

```sql
CREATE DATABASE passwd_db;
```

### 4. Generate Prisma client and apply schema

```bash
pnpm db:generate
pnpm db:push
```

### 5. Start development server

```bash
pnpm dev
```

The server will be running at `http://localhost:3001`

## 📚 API Endpoints

### Authentication

#### Register new user
```http
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Login
```http
POST /api/auth/signin
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get profile (authenticated)
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### Passwords (all require authentication)

#### Create password
```http
POST /api/passwords
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Gmail",
  "username": "user@gmail.com",
  "password": "password123",
  "website": "https://gmail.com",
  "category": "Email",
  "favorite": false
}
```

#### List all passwords
```http
GET /api/passwords
Authorization: Bearer {token}
```

#### Search passwords
```http
GET /api/passwords/search?q=gmail
Authorization: Bearer {token}
```

#### Get specific password
```http
GET /api/passwords/{id}
Authorization: Bearer {token}
```

#### Update password
```http
PUT /api/passwords/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Gmail Updated",
  "favorite": true
}
```

#### Delete password
```http
DELETE /api/passwords/{id}
Authorization: Bearer {token}
```

## 🛠️ Available Scripts

```bash
pnpm dev           # Start server in development mode
pnpm build         # Compile TypeScript to JavaScript
pnpm start         # Start server in production
pnpm db:generate   # Generate Prisma client
pnpm db:push       # Apply schema to database
pnpm db:migrate    # Create and apply migrations
pnpm db:studio     # Open Prisma Studio (database GUI)
```

## 🔒 Security

- User passwords are hashed with **bcrypt** (10 rounds)
- Stored passwords are encrypted with **AES-256-GCM**
- JWT tokens with configurable expiration
- Data validation on all routes
- Configurable CORS
- SQL injection protection via Prisma

## 📁 Project Structure

```
api/
├── config/          # Configurations (database)
├── controllers/     # Route controllers
├── middlewares/     # Middlewares (auth, errorHandler)
├── prisma/          # Prisma schema
├── routes/          # Route definitions
├── services/        # Business logic
├── utils/           # Utilities (crypto, jwt)
├── server.ts        # Application entry point
└── package.json     # Dependencies and scripts
```

## 🌐 CORS

By default, CORS is configured to accept requests from `http://localhost:5173` (React frontend).

To add more origins, update the `ALLOWED_ORIGINS` variable in `.env`:

```env
ALLOWED_ORIGINS="http://localhost:5173,https://your-domain.com"
```

## 📝 License

MIT
