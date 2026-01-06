# 🔐 Password Manager

A modern, secure, and self-hosted password manager built with React, TypeScript, Node.js, and PostgreSQL.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)

## ✨ Features

### 🔒 Security First
- **AES-256-GCM encryption** for all stored passwords
- **bcrypt hashing** for user passwords
- **JWT** for secure authentication
- **Unique salt** for each encrypted password
- **SQL Injection protection** via Prisma ORM

### 🎨 Modern Interface
- Premium and responsive design
- Smooth animations and micro-interactions
- Dark mode with glassmorphism
- Intuitive user experience
- Vibrant and harmonious color palette

### 🚀 Functionality
- User registration and authentication
- Create, edit, and delete passwords
- Organize by categories
- Mark favorites
- Quick search
- One-click password copying
- Strong password generator

## 🏗️ Architecture

```
passwd/
├── web/                    # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.tsx        # Main app
│   │   └── main.tsx       # Entry point
│   └── package.json
│
├── api/                    # Node.js + Express Backend
│   ├── controllers/       # Controllers
│   ├── services/          # Business logic
│   ├── routes/            # API routes
│   ├── middlewares/       # Middlewares
│   ├── utils/             # Utilities (crypto, jwt)
│   ├── prisma/            # Database schema
│   └── server.ts          # Express server
│
└── docker-compose.yml     # PostgreSQL + pgAdmin
```

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ 
- [pnpm](https://pnpm.io/) (package manager)
- [Docker](https://www.docker.com/) (for database)

### 1. Clone the repository

```bash
git clone https://github.com/daviramosds/passwd
cd passwd
```

### 2. Start the database

```bash
docker-compose up -d
```

This will start:
- **PostgreSQL** on port `5432`
- **pgAdmin** on port `5050` (access at http://localhost:5050)
  - Email: `admin@admin.com`
  - Password: `admin`

### 3. Configure and start the Backend

```bash
cd api

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Edit .env with your settings
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/passwd_db?schema=public"
# JWT_SECRET="your-secret-key-here"
# ENCRYPTION_KEY="your-32-character-key"

# Generate Prisma client and apply schema
pnpm db:generate
pnpm db:push

# Start development server
pnpm dev
```

Backend will be running at `http://localhost:3001`

### 4. Configure and start the Frontend

```bash
cd web

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Frontend will be running at `http://localhost:5173`

## 🔧 Configuration

### Environment Variables (Backend)

Create a `.env` file in `/api`:

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/passwd_db?schema=public"

# JWT
JWT_SECRET="generate-a-strong-secret-key-here"
JWT_EXPIRES_IN="7d"

# Encryption (must be exactly 32 characters)
ENCRYPTION_KEY="your-32-character-key-here"

# Server
PORT=3001
NODE_ENV="development"

# CORS
ALLOWED_ORIGINS="http://localhost:5173"
```

### Generating Secure Keys

To generate a secure JWT key:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

To generate a 32-character encryption key:
```bash
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

## 📚 API Documentation

### Interactive Documentation (Swagger)

Once the backend is running, access the interactive API documentation at:

**http://localhost:3001/api-docs**

The Swagger UI provides:
- 📖 Complete API endpoint documentation
- 🧪 Interactive testing interface
- 📝 Request/response schemas
- 🔐 Built-in authentication testing
- 💡 Example requests and responses

### Authentication

#### Register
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

### Passwords (requires authentication)

```http
GET    /api/passwords              # List all
POST   /api/passwords              # Create new
GET    /api/passwords/:id          # Get one
PUT    /api/passwords/:id          # Update
DELETE /api/passwords/:id          # Delete
GET    /api/passwords/search?q=... # Search
```

> All password routes require header: `Authorization: Bearer {token}`
> 
> **Tip**: Use the Swagger UI at `/api-docs` to test these endpoints interactively!

## 🛠️ Technologies

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **PostgreSQL** - Database
- **bcrypt** - Password hashing
- **jsonwebtoken** - Authentication
- **express-validator** - Validation
- **Swagger** - API documentation

### DevOps
- **Docker** - Containerization
- **pnpm** - Package manager

## 🔒 Security

This project implements security best practices:

1. **Encryption at rest**: All passwords are encrypted with AES-256-GCM before storage
2. **User password hashing**: Login passwords are hashed with bcrypt (10 rounds)
3. **Unique salt**: Each encrypted password has its own salt
4. **Authentication tags**: GCM provides integrated authentication
5. **JWT with expiration**: Tokens expire automatically
6. **Data validation**: All inputs are validated
7. **Configurable CORS**: Control allowed origins
8. **SQL Injection protection**: Prisma ORM prevents SQL injection

## 📦 Useful Scripts

### Backend (api/)
```bash
pnpm dev           # Development with hot reload
pnpm build         # Build for production
pnpm start         # Start production
pnpm db:generate   # Generate Prisma client
pnpm db:push       # Apply schema to DB
pnpm db:migrate    # Create migration
pnpm db:studio     # Open Prisma Studio
```

### Frontend (web/)
```bash
pnpm dev           # Development
pnpm build         # Build for production
pnpm preview       # Preview build
```

### Docker
```bash
docker-compose up -d        # Start DB
docker-compose down         # Stop DB
docker-compose logs         # View logs
docker-compose ps           # Container status
```

## 🌐 Service Access

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **API Documentation (Swagger)**: http://localhost:3001/api-docs
- **pgAdmin**: http://localhost:5050
  - Email: `admin@admin.com`
  - Password: `admin`
- **PostgreSQL**: `localhost:5432`
  - User: `postgres`
  - Password: `postgres`
  - Database: `passwd_db`

## 🚢 Deployment

### Backend

1. Configure environment variables in production
2. Use a managed PostgreSQL database (AWS RDS, Heroku Postgres, etc.)
3. Generate strong keys for JWT and encryption
4. Configure HTTPS
5. Use `pnpm build` and `pnpm start`

### Frontend

1. Configure production API URL
2. Build: `pnpm build`
3. Deploy the `dist/` folder to services like:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - GitHub Pages

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/MyFeature`)
3. Commit your changes (`git commit -m 'Add MyFeature'`)
4. Push to the branch (`git push origin feature/MyFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

This is an educational/personal project. For production use, consider:
- Professional security audits
- Extensive testing
- Regular data backups
- Proper monitoring and logging
- Compliance with local regulations (GDPR, CCPA, etc.)

## 📧 Contact

For questions or suggestions, open an issue in the repository.

---

**Built with ❤️ and TypeScript**
