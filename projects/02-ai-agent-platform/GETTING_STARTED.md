# Getting Started - AI Agent Platform

## Prerequisites
- Node.js 18+
- Python 3.11+
- OpenAI API key
- Yarn

## Quick Start

### 1. Install Dependencies
```bash
cd projects/02-ai-agent-platform
yarn install
```

### 2. Set Environment Variables
```bash
cp .env.example .env
# Edit .env and add your OpenAI API key
OPENAI_API_KEY=your_key_here
```

### 3. Run Locally
```bash
yarn dev
```

Frontend: http://localhost:3000
Backend: http://localhost:3001

## Features

- Conversational AI with streaming responses
- RAG-based retrieval from knowledge base
- Tool integration (search, calendar, email)
- Multi-turn conversation support
- Audit logging and access controls

## Testing

```bash
yarn test-all
```

## Deployment

```bash
docker-compose -f docker-compose.prod.yml up -d
kubectl apply -f k8s/
```
