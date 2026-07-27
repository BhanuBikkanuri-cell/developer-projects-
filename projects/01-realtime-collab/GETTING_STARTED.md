# Getting Started

## Prerequisites
- Node.js 18+
- Yarn
- Docker & Docker Compose
- Rust (for some projects)

## Local Development Setup

### Option 1: Docker Compose (Recommended)
```bash
cd projects/01-realtime-collab
docker-compose up -d
```

Access frontend at http://localhost:3000
Backend at http://localhost:3001

### Option 2: Manual Setup
```bash
cd projects/01-realtime-collab
yarn install
yarn dev
```

## Running Tests
```bash
yarn test-all
```

## Building for Production
```bash
yarn build-all
docker-compose -f docker-compose.prod.yml up -d
```

## Deploying to Kubernetes
```bash
kubectl apply -f k8s/
kubectl rollout status deployment/collab-backend
```

## Architecture

### Real-time Sync
- Uses Yjs for CRDT-based operational transformation
- WebSocket provider for real-time communication
- Redis Pub/Sub for horizontal scaling

### Persistence
- PostgreSQL for event log storage
- Redis for caching and session state

### Infrastructure
- Kubernetes for orchestration
- Prometheus/Grafana for monitoring
- Jaeger for distributed tracing

## Performance Benchmarks
- Sub-100ms sync latency (p95)
- Supports 500+ concurrent connections per instance
- Horizontal scaling via Redis Pub/Sub

## Monitoring
- Access Grafana at http://localhost:3000/grafana
- Prometheus metrics at http://localhost:9090

## Contributing
See CONTRIBUTING.md for development guidelines.
