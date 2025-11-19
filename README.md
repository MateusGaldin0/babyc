# Bebecomce - Baby & Kids Clothing E-commerce Platform

A full-stack e-commerce platform built as a comprehensive learning project covering modern web development technologies, cloud infrastructure, and observability practices.

## Project Overview

Bebecomce is a production-ready e-commerce platform for baby and kids clothing, designed to demonstrate and teach:

- **Full-stack TypeScript development** with Next.js and NestJS
- **Modern React patterns** using Next.js 14+ App Router
- **Backend API design** with NestJS and PostgreSQL
- **Message-driven architecture** using RabbitMQ
- **Complete observability stack** with Grafana, Prometheus, and Loki
- **Infrastructure as Code** using Terraform
- **Cloud deployment** on GCP and AWS
- **DevOps practices** with Docker and CI/CD

## Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching (to be added)
- **Zustand** - State management (to be added)

### Backend
- **NestJS** - Node.js framework
- **TypeScript** - Type safety
- **PostgreSQL** - Primary database
- **Prisma ORM** - Database toolkit (to be added)
- **Redis** - Caching and sessions
- **Swagger** - API documentation

### Messaging & Events
- **RabbitMQ** - Message broker for async processing

### Observability
- **Grafana** - Metrics visualization
- **Prometheus** - Metrics collection
- **Loki** - Log aggregation
- **OpenTelemetry** - Distributed tracing (to be added)

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Local development
- **Terraform** - Infrastructure as Code (to be added)
- **Kubernetes** - Orchestration (optional, to be added)

### Cloud Platforms (Planned)
- **GCP**: Cloud Run, Cloud SQL, Cloud Storage, Pub/Sub
- **AWS**: EC2, RDS, S3, SQS

## Project Structure

```
bebecomce/
├── apps/
│   ├── web/              # Next.js frontend application
│   ├── api/              # NestJS backend API
│   └── admin/            # Admin dashboard (to be added)
├── packages/
│   ├── shared/           # Shared TypeScript types (to be added)
│   ├── ui/               # Shared UI components (to be added)
│   └── config/           # Shared configurations (to be added)
├── infrastructure/
│   ├── terraform/        # Terraform IaC files
│   ├── docker/           # Dockerfiles
│   └── k8s/              # Kubernetes manifests
├── observability/
│   ├── grafana/          # Grafana dashboards and configs
│   └── prometheus/       # Prometheus configuration
├── docker-compose.yml    # Local development environment
├── package.json          # Root package configuration
└── turbo.json           # Turborepo configuration
```

## Getting Started

### Prerequisites

- **Node.js** >= 20.0.0
- **npm** >= 10.0.0
- **Docker** and **Docker Compose**

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bbcomce
```

2. Install dependencies:
```bash
npm install
```

3. Start the development infrastructure (PostgreSQL, Redis, RabbitMQ, etc.):
```bash
docker-compose up -d
```

4. Start the development servers:
```bash
npm run dev
```

This will start:
- **Frontend** at http://localhost:3000
- **API** at http://localhost:3001
- **API Docs** at http://localhost:3001/api/docs

### Development Services

The Docker Compose setup includes:

- **PostgreSQL** (port 5432) - Database
- **Redis** (port 6379) - Cache
- **RabbitMQ** (port 5672, management UI at 15672) - Message broker
- **Prometheus** (port 9090) - Metrics
- **Grafana** (port 3000) - Visualization (admin/admin123)
- **Loki** (port 3100) - Logs

Access Grafana at http://localhost:3000 (credentials: admin/admin123)

## Development

### Available Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps
- `npm run lint` - Lint all apps
- `npm run format` - Format code with Prettier
- `npm run clean` - Clean all build artifacts

### Project Phases

#### Phase 1: Foundation (Current)
- ✅ Monorepo setup with Turborepo
- ✅ Next.js frontend initialization
- ✅ NestJS backend initialization
- ✅ Docker Compose for local development
- ✅ Basic observability stack

#### Phase 2: Core Backend (Next)
- Database schema design
- Prisma ORM setup
- Authentication & authorization
- RESTful APIs for products and orders

#### Phase 3: Frontend Development
- Product catalog with search
- Shopping cart
- Checkout flow
- User dashboard

#### Phase 4: Advanced Features
- Payment integration (Stripe)
- Message queue processing
- Email notifications
- Inventory management

#### Phase 5: Observability
- Metrics instrumentation
- Custom Grafana dashboards
- Distributed tracing
- Alerting

#### Phase 6: Infrastructure & Deployment
- Terraform configurations
- Cloud deployment (GCP/AWS)
- CI/CD pipelines

## Learning Goals

This project covers:

1. **TypeScript Development** - Full-stack type-safe development
2. **Modern React** - Next.js 14+ with App Router, Server Components
3. **Backend Architecture** - NestJS modules, services, controllers
4. **Database Design** - PostgreSQL schema design with Prisma
5. **Message Queues** - Async processing with RabbitMQ
6. **Observability** - Metrics, logs, and traces
7. **Infrastructure** - Docker, Terraform, cloud platforms
8. **DevOps** - CI/CD, monitoring, deployment

## Contributing

This is a learning project. Feel free to explore, experiment, and learn!

## License

MIT
