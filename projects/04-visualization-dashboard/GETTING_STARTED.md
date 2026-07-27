# Getting Started - Visualization Dashboard

## Prerequisites
- Node.js 18+
- ClickHouse or TimescaleDB
- Kafka
- Yarn

## Quick Start

### 1. Start Infrastructure
```bash
cd projects/04-visualization-dashboard
docker-compose up -d clickhouse kafka redis postgres
```

### 2. Install & Run
```bash
yarn install
yarn dev
```

Frontend: http://localhost:3000
Backend: http://localhost:3001

## Features

- Real-time metric streaming via WebSocket
- D3 and Visx visualizations
- WebGL acceleration for large datasets
- Custom dashboard builder
- Export & scheduled reports

## Streaming Data

Send metrics to backend:
```bash
curl -X POST http://localhost:3001/metrics \
  -H "Content-Type: application/json" \
  -d '{"name": "cpu_usage", "value": 45.2, "timestamp": 1625097600}'
```

## Performance Testing

```bash
# Generate synthetic metrics
node scripts/generate-metrics.js

# Load test
k6 run performance/load-test.js
```

## Deployment

```bash
docker-compose -f docker-compose.prod.yml up -d
kubectl apply -f k8s/
```
