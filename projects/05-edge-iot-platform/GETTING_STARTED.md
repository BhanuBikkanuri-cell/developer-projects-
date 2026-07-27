# Getting Started - Edge IoT Platform

## Prerequisites
- Node.js 18+
- Rust 1.70+
- Docker & Docker Compose
- MQTT broker (EMQX)
- InfluxDB or TimescaleDB

## Quick Start

### 1. Start Services
```bash
cd projects/05-edge-iot-platform
docker-compose up -d
```

### 2. Build Device Agent
```bash
cd agent
cargo build --release
```

### 3. Run Backend & Frontend
```bash
yarn install
yarn dev
```

Frontend: http://localhost:3000
Backend: http://localhost:3001

## Device Agent

The agent runs on edge devices and:
- Securely connects to MQTT broker
- Buffers telemetry when offline
- Syncs on reconnection
- Performs OTA updates

## Simulation

Run simulated 1000 devices:
```bash
node scripts/simulate-devices.js --count 1000
```

## Management

- View device status: http://localhost:3000/devices
- Deploy OTA update: http://localhost:3000/ota
- View telemetry: http://localhost:3000/telemetry

## Security

- mTLS for device communication
- Firmware signing with RSA keys
- Role-based access control
- Audit logging

## Deployment

```bash
docker-compose -f docker-compose.prod.yml up -d
kubectl apply -f k8s/
```
