#!/usr/bin/env node

/**
 * Portfolio Project Index
 * Advanced projects for Frontend, Full-Stack, CMS/E-commerce, and QA roles
 */

const projects = [
  {
    id: 1,
    name: "Real-time Collaboration Platform",
    path: "projects/01-realtime-collab",
    roles: ["Frontend", "Full-Stack", "QA"],
    tech: ["React", "Node.js", "Yjs", "WebSocket", "PostgreSQL", "Redis", "Kubernetes"],
    difficulty: "Advanced",
    description: "CRDT-based document collaboration with presence, cursors, and operational history",
    milestones: 4,
    resumeBullets: [
      "Architected CRDT-based real-time sync achieving sub-100ms latency",
      "Implemented horizontally-scalable WebSocket backend with Redis Pub/Sub",
      "Built persistence layer with PostgreSQL operation replay and history",
    ],
  },
  {
    id: 2,
    name: "AI Agent Platform",
    path: "projects/02-ai-agent-platform",
    roles: ["Full-Stack", "Frontend", "QA"],
    tech: ["React", "FastAPI/Node.js", "OpenAI", "FAISS", "RAG", "PostgreSQL"],
    difficulty: "Advanced",
    description: "AI orchestration platform with tool integrations, RAG retrieval, and streaming UI",
    milestones: 4,
    resumeBullets: [
      "Built RAG-powered assistant combining LLMs with vector search",
      "Implemented secure tool execution sandbox with audit logging",
      "Designed multi-turn conversation state management and persistence",
    ],
  },
  {
    id: 3,
    name: "E-commerce Microservices",
    path: "projects/03-ecommerce-microservices",
    roles: ["Full-Stack", "CMS & E-commerce", "QA"],
    tech: ["Next.js", "Node.js", "gRPC", "Kafka", "PostgreSQL", "Stripe", "Kubernetes"],
    difficulty: "Advanced",
    description: "Event-driven microservices with saga patterns, payments, and inventory management",
    milestones: 4,
    resumeBullets: [
      "Implemented microservices with Kafka-driven eventual consistency",
      "Built payment and inventory compensation flows for resilience",
      "Designed multi-region deployment with automated canary rollouts",
    ],
  },
  {
    id: 4,
    name: "Real-time Analytics Dashboard",
    path: "projects/04-visualization-dashboard",
    roles: ["Frontend", "Full-Stack", "QA"],
    tech: ["React", "D3", "WebGL", "Node.js", "Kafka", "ClickHouse"],
    difficulty: "Advanced",
    description: "High-performance dashboard with streaming metrics, drill-down, and custom widgets",
    milestones: 4,
    resumeBullets: [
      "Built D3/WebGL visualizations handling 10k+ events/sec",
      "Implemented ClickHouse OLAP pipeline reducing query latency 10x",
      "Designed real-time aggregation with Kafka streaming",
    ],
  },
  {
    id: 5,
    name: "Edge IoT Platform",
    path: "projects/05-edge-iot-platform",
    roles: ["Full-Stack", "Backend/Systems", "QA"],
    tech: ["Go/Rust", "Node.js", "MQTT", "InfluxDB", "mTLS", "OTA Updates"],
    difficulty: "Advanced",
    description: "Device management platform with secure telemetry, OTA updates, and edge compute",
    milestones: 4,
    resumeBullets: [
      "Implemented secure device agent with offline buffering and mTLS",
      "Built OTA update pipeline with firmware signing and rollback",
      "Designed device shadow for eventual consistency across fleet",
    ],
  },
];

console.log("====================================");
console.log("🎯 Advanced Portfolio Projects (5)");
console.log("====================================\n");

projects.forEach((proj) => {
  console.log(`\n${proj.id}. ${proj.name}`);
  console.log(`   Path: ${proj.path}`);
  console.log(`   Roles: ${proj.roles.join(" • ")}`);
  console.log(`   Tech: ${proj.tech.join(", ")}`);
  console.log(`   Difficulty: ${proj.difficulty}`);
  console.log(`   Milestones: ${proj.milestones}`);
  console.log(`   ${proj.description}`);
});

console.log("\n====================================");
console.log("📊 Summary");
console.log("====================================");
console.log(`Total Projects: ${projects.length}`);
console.log(`Total Milestones: ${projects.reduce((sum, p) => sum + p.milestones, 0)}`);
console.log(`Total Resume Bullets: ${projects.reduce((sum, p) => sum + p.resumeBullets.length, 0)}`);

console.log("\n====================================");
console.log("🚀 Quick Start");
console.log("====================================");
console.log("1. Read PORTFOLIO_GUIDE.md");
console.log("2. Choose a project folder");
console.log("3. Run: docker-compose up -d");
console.log("4. Open http://localhost:3000");

console.log("\n====================================");
console.log("📚 Documentation");
console.log("====================================");
console.log("- README.md (top-level overview)");
console.log("- PORTFOLIO_GUIDE.md (complete guide)");
console.log("- projects/[N]/README.md (project details)");
console.log("- projects/[N]/GETTING_STARTED.md (setup)");

console.log("\n✅ All projects ready!");
console.log("Next: Pick one and run yarn dev\n");
