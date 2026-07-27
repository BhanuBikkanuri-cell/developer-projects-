# Getting Started - E-commerce Microservices

## Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL knowledge
- Stripe sandbox account (for payments)

## Quick Start

### 1. Start Services
```bash
cd projects/03-ecommerce-microservices
docker-compose up -d
```

### 2. Initialize Database
```bash
docker-compose exec postgres psql -U user -d ecommerce -f scripts/init.sql
```

### 3. Run Services
```bash
yarn dev
```

## Services

- **Frontend**: Next.js storefront (port 3000)
- **Users Service**: User management & auth (port 3001)
- **Catalog Service**: Product catalog (port 3002)
- **Cart Service**: Shopping cart (port 3003)
- **Orders Service**: Order processing (port 3004)
- **Payments Service**: Payment processing (port 3005)

## Event-Driven Architecture

Services communicate via RabbitMQ/Kafka:
- `order.created` - Order placed
- `order.confirmed` - Order confirmed
- `payment.processed` - Payment succeeded

## Testing

```bash
# Unit tests
yarn test-all

# E2E tests
yarn test-e2e

# Chaos tests
yarn test-chaos
```

## Deployment

```bash
kubectl apply -f k8s/
```
