export type ImplementationLevel = 
  | 'Direct Implementation' 
  | 'Research Tested' 
  | 'Collaborative Integration' 
  | 'Development Tool';

export interface SkillItem {
  name: string;
  level: ImplementationLevel;
  highlight: string;
  projectContext: string[];
}

export interface SkillCategory {
  id: string;
  title: { en: string; id: string };
  description: { en: string; id: string };
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: { en: "Frontend Development", id: "Pengembangan Frontend" },
    description: {
      en: "Responsive user interfaces, real-time telemetry dashboards, and modern SPAs.",
      id: "Antarmuka responsif, dashboard telemetri real-time, dan web modern."
    },
    skills: [
      { name: "React.js", level: "Direct Implementation", highlight: "Component hierarchy, hooks, state", projectContext: ["Mag-Sense", "Portfolio"] },
      { name: "Vite", level: "Direct Implementation", highlight: "Modern frontend bundling", projectContext: ["Mag-Sense", "Portfolio"] },
      { name: "Tailwind CSS", level: "Direct Implementation", highlight: "Utility styling & dark UI", projectContext: ["Mag-Sense", "Desa Gosono"] },
      { name: "JavaScript", level: "Direct Implementation", highlight: "Async workflows & DOM APIs", projectContext: ["All Projects"] },
      { name: "HTML5 & CSS3", level: "Direct Implementation", highlight: "Semantic layout & design", projectContext: ["All Projects"] }
    ]
  },
  {
    id: "backend",
    title: { en: "Backend & REST APIs", id: "Backend & REST API" },
    description: {
      en: "Server runtime, RESTful endpoints, data services, and real-time middleware.",
      id: "Runtime server, endpoint RESTful, layanan data, dan middleware."
    },
    skills: [
      { name: "Node.js", level: "Direct Implementation", highlight: "Event-driven runtime & backend services", projectContext: ["Mag-Sense", "Edge Sync Research"] },
      { name: "Express.js", level: "Direct Implementation", highlight: "REST routing, auth & middleware", projectContext: ["Mag-Sense", "Note App"] },
      { name: "REST API Design", level: "Direct Implementation", highlight: "Structured endpoints & JSON schemas", projectContext: ["Mag-Sense", "Jateng-DIY"] },
      { name: "Axios", level: "Direct Implementation", highlight: "HTTP client abstractions", projectContext: ["Mag-Sense", "Desa Gosono"] }
    ]
  },
  {
    id: "iot",
    title: { en: "IoT & Protocols", id: "IoT & Protokol" },
    description: {
      en: "Multi-protocol communication, sensor telemetry ingestion, and live streams.",
      id: "Komunikasi multi-protokol, ingest sensor, dan data real-time."
    },
    skills: [
      { name: "MQTT", level: "Direct Implementation", highlight: "Pub/Sub telemetry broker integration", projectContext: ["Mag-Sense", "Edge-Cloud Research"] },
      { name: "Socket.IO / WebSockets", level: "Direct Implementation", highlight: "Bidirectional live telemetry", projectContext: ["Mag-Sense Web"] },
      { name: "ESP32 Integration", level: "Collaborative Integration", highlight: "Microclimate sensor data capture", projectContext: ["Mag-Sense IoT"] },
      { name: "IoT System Integration", level: "Direct Implementation", highlight: "Device-to-cloud pipelines", projectContext: ["Mag-Sense", "Research"] }
    ]
  },
  {
    id: "edge-cloud",
    title: { en: "Edge-Cloud Sync", id: "Sinkronisasi Edge-Cloud" },
    description: {
      en: "Resilient synchronization, offline caching, and failover retry mechanisms.",
      id: "Sinkronisasi tangguh, caching offline, dan mekanisme retry."
    },
    skills: [
      { name: "Edge Architecture", level: "Research Tested", highlight: "Distributed node processing", projectContext: ["Edge-Cloud Research"] },
      { name: "Offline Sync", level: "Research Tested", highlight: "Reconnection queues & idempotency", projectContext: ["Edge-Cloud Research"] },
      { name: "Cloud Sync (UPSERT)", level: "Research Tested", highlight: "Edge-to-Central Postgres consistency", projectContext: ["Mag-Sense", "Research"] },
      { name: "Distributed Integrity", level: "Research Tested", highlight: "Zero-duplicate audit verification", projectContext: ["Research Benchmarks"] }
    ]
  },
  {
    id: "database",
    title: { en: "Databases & Storage", id: "Basis Data & Penyimpanan" },
    description: {
      en: "Relational persistence, embedded edge engines, and cloud BaaS data stores.",
      id: "Persistensi relasional, basis data edge, dan cloud BaaS."
    },
    skills: [
      { name: "PostgreSQL", level: "Direct Implementation", highlight: "Relational schema & central telemetry", projectContext: ["Mag-Sense Central", "Research"] },
      { name: "SQLite", level: "Direct Implementation", highlight: "Embedded edge buffer database", projectContext: ["Mag-Sense Edge", "Research"] },
      { name: "Supabase", level: "Direct Implementation", highlight: "Cloud Postgres & authentication", projectContext: ["Desa Gosono", "PlantPal"] }
    ]
  },
  {
    id: "languages-tools",
    title: { en: "Languages & Tools", id: "Bahasa & Peralatan" },
    description: {
      en: "Programming languages, scripts, version control, and containerization.",
      id: "Bahasa pemrograman, skrip, kontrol versi, dan kontainer."
    },
    skills: [
      { name: "Python", level: "Direct Implementation", highlight: "Telemetry analysis scripts", projectContext: ["Research Benchmarks"] },
      { name: "SQL", level: "Direct Implementation", highlight: "DDL, joins, foreign-keys", projectContext: ["PostgreSQL", "SQLite"] },
      { name: "Docker", level: "Development Tool", highlight: "Containerized edge & central testing", projectContext: ["Mag-Sense", "Research"] },
      { name: "Git & GitHub", level: "Development Tool", highlight: "Version control & collaboration", projectContext: ["All Repositories"] }
    ]
  }
];
