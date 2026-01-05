# 🚀 Quick Start Guide

Quick guide to get the Password Manager up and running in minutes!

## Prerequisites Installed?

- ✅ Node.js 20+
- ✅ pnpm (`npm install -g pnpm`)
- ✅ Docker Desktop

## 1️⃣ Start the Database (30 seconds)

```bash
# In the project root
docker-compose up -d
```

Wait for the images to download. You'll see:
- ✔️ Container `passwd_db` (PostgreSQL)
- ✔️ Container `passwd_pgadmin` (Web Interface)

## 2️⃣ Configure and Start the Backend (2 minutes)

```bash
cd api

# Install dependencies
pnpm install

# Create .env file
cp .env.example .env

# IMPORTANT: Edit .env and generate secure keys:
# In PowerShell or Unix terminal:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"  # JWT_SECRET
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"  # ENCRYPTION_KEY

# Generate Prisma client
pnpm db:generate

# Apply schema to database
pnpm db:push

# Start server
pnpm dev
```

✅ Backend running at: http://localhost:3001

## 3️⃣ Configure and Start the Frontend (1 minute)

```bash
# In another terminal, in project root
cd web

# Install dependencies
pnpm install

# Start server
pnpm dev
```

✅ Frontend running at: http://localhost:5173

## 🎉 Ready!

Access http://localhost:5173 and create your account!

### Available Resources:

- 🌐 **App**: http://localhost:5173
- 🔌 **API**: http://localhost:3001
- 🛠️ **pgAdmin**: http://localhost:5050
  - Email: `admin@admin.com`
  - Password: `admin`
- 🗄️ **PostgreSQL**: `localhost:5432`
  - User: `postgres`
  - Password: `postgres`
  - Database: `passwd_db`

## 📝 Minimum .env Configuration

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/passwd_db?schema=public"
JWT_SECRET="paste-here-the-64-character-hash"
ENCRYPTION_KEY="paste-here-the-32-character-hash"
PORT=3001
NODE_ENV="development"
ALLOWED_ORIGINS="http://localhost:5173"
```

## ⚡ Useful Commands

```bash
# Stop the database
docker-compose down

# View database logs
docker-compose logs -f postgres

# Open Prisma Studio (database GUI)
cd api && pnpm db:studio

# Reset database (deletes all data!)
cd api && pnpm db:push --force-reset
```

## ❓ Common Issues

### "Port 5432 already in use"
You already have PostgreSQL running locally. Stop the service or change the port in docker-compose.yml

### "Cannot find module @prisma/client"
Run `pnpm db:generate` in the `/api` directory

### "Invalid encryption key"
The ENCRYPTION_KEY must be exactly 32 hexadecimal characters (16 bytes)

### Frontend doesn't connect to API
Check if the backend is running at `http://localhost:3001` and there are no console errors

---

**Didn't work?** Open an issue or check the complete [README.md](README.md)!
