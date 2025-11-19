# Quick Start Guide

Welcome to Bebecomce! This guide will help you get up and running quickly.

## 🚀 First Time Setup

### 1. Install Dependencies

```bash
npm install
```

This will install all dependencies for the monorepo, including both frontend and backend packages.

### 2. Start Infrastructure Services

Start PostgreSQL, Redis, RabbitMQ, and the observability stack:

```bash
docker-compose up -d
```

Verify all services are running:

```bash
docker-compose ps
```

You should see all services in "Up" status.

### 3. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

The default values are already configured for local development.

### 4. Start Development Servers

Start both frontend and backend in development mode:

```bash
npm run dev
```

This will start:
- **Frontend (Next.js)**: http://localhost:3000
- **Backend API (NestJS)**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs

## 🎯 Access Points

### Application
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001
- **API Docs (Swagger)**: http://localhost:3001/api/docs

### Infrastructure Services
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **RabbitMQ Management**: http://localhost:15672 (user: bebecomce, pass: dev_password_123)

### Observability
- **Grafana**: http://localhost:3000 (user: admin, pass: admin123)
  - Note: This conflicts with Next.js port, access after stopping dev servers
- **Prometheus**: http://localhost:9090
- **Loki**: http://localhost:3100

## 📚 Next Steps

### Phase 2: Core Backend Development

Now that the foundation is set up, here's what to work on next:

1. **Set up Prisma ORM**
   - Initialize Prisma
   - Design database schema (users, products, categories, orders)
   - Create migrations

2. **Implement Authentication**
   - JWT-based authentication
   - User registration and login
   - Password hashing with bcrypt

3. **Build Core APIs**
   - Products CRUD
   - Categories management
   - Shopping cart endpoints

### Learning Resources

- **Next.js**: https://nextjs.org/docs
- **NestJS**: https://docs.nestjs.com
- **Prisma**: https://www.prisma.io/docs
- **Grafana**: https://grafana.com/docs
- **Terraform**: https://www.terraform.io/docs

## 🛠️ Useful Commands

```bash
# Development
npm run dev          # Start all apps in dev mode
npm run build        # Build all apps
npm run lint         # Lint all apps
npm run format       # Format code with Prettier

# Docker
docker-compose up -d              # Start services
docker-compose down               # Stop services
docker-compose logs -f [service]  # View logs
docker-compose ps                 # Check status

# Git
git status           # Check repo status
git log --oneline    # View commit history
git branch           # List branches
```

## 🐛 Troubleshooting

### Port Already in Use

If you get "port already in use" errors:

```bash
# Check what's using the port (example: port 3000)
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Docker Issues

```bash
# Reset everything
docker-compose down -v
docker-compose up -d

# View logs
docker-compose logs -f
```

### Dependencies Issues

```bash
# Clean install
npm run clean
npm install
```

## 💡 Tips

1. **Keep Docker running** - The dev servers need PostgreSQL, Redis, and RabbitMQ
2. **Check API docs** - Swagger UI at `/api/docs` is auto-generated
3. **Use Prettier** - Run `npm run format` before committing
4. **Explore Grafana** - Great for learning observability patterns
5. **Read the logs** - Both Next.js and NestJS have helpful error messages

## 🎓 Learning Path

1. **Week 1-2**: Get familiar with Next.js and React patterns
2. **Week 3-4**: Learn NestJS and build RESTful APIs
3. **Week 5-6**: Database design with Prisma
4. **Week 7-8**: Message queues with RabbitMQ
5. **Week 9-10**: Observability with Grafana stack
6. **Week 11-12**: Infrastructure as Code with Terraform

Happy coding and learning!
