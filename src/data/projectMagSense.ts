import type { ProjectItem } from './projectTypes';

export const magSenseProject: ProjectItem = {
  id: "mag-sense",
  number: "01",
  title: "MAG-SENSE — Smart Maggot Farming Platform",
  category: "IoT | Web Development | Smart Agriculture | Edge-Cloud",
  shortDescription: {
    en: "Automated microclimate and growth monitoring system for Black Soldier Fly (BSF) cultivation.",
    id: "Platform otomasi mikroklimat dan monitoring pertumbuhan budidaya maggot BSF berbasis IoT."
  },
  overview: {
    en: "Mag-Sense is an integrated smart maggot farming monitoring system designed to support Black Soldier Fly cultivation. It unifies environmental telemetry, growth tracking, historical data storage, and harvest prediction into a cohesive platform.",
    id: "Mag-Sense adalah platform budidaya maggot BSF terintegrasi yang menyatukan otomasi mikroklimat, pemantauan pertumbuhan, manajemen data, dan estimasi panen."
  },
  context: {
    en: "Capstone project deployed for Pondok Pesantren Al-Anwar, Pakijangan.",
    id: "Proyek Capstone yang ditujukan untuk Pondok Pesantren Al-Anwar, Pakijangan."
  },
  individualRole: {
    en: [
      "Software implementation and architectural telecommunication integration",
      "Frontend web application development with React and Vite",
      "Backend API development with Node.js and Express.js",
      "Database integration and management (PostgreSQL & SQLite)",
      "Real-time telemetry dashboards using Socket.IO and MQTT brokers",
      "Edge-to-cloud data integration"
    ],
    id: [
      "Implementasi perangkat lunak dan integrasi sistem telekomunikasi",
      "Pengembangan aplikasi web frontend dengan React dan Vite",
      "Pengembangan backend REST API dengan Node.js dan Express.js",
      "Integrasi basis data (PostgreSQL dan SQLite lokal)",
      "Dashboard monitoring real-time berbasis Socket.IO dan MQTT broker",
      "Alur sinkronisasi data edge-ke-cloud"
    ]
  },
  technologies: [
    "React.js", "Vite", "Node.js", "Express.js", 
    "PostgreSQL", "SQLite", "MQTT", "Socket.IO", "Python", "Docker"
  ],
  keyContributions: {
    en: [
      "Engineered responsive monitoring dashboard for real-time sensor streams (temperature, humidity, moisture).",
      "Integrated dual-database architecture: local SQLite on edge device and central PostgreSQL in cloud.",
      "Built resilient WebSocket/Socket.IO communication bridge for instant actuator state and sensor updates."
    ],
    id: [
      "Membangun dashboard monitoring responsif untuk visualisasi sensor real-time (suhu, kelembapan udara, kelembapan media).",
      "Mengintegrasikan arsitektur basis data ganda: SQLite lokal pada edge device dan PostgreSQL terpusat di cloud.",
      "Membangun jembatan komunikasi Socket.IO untuk pembaruan status aktuator dan telemetri instan."
    ]
  },
  challengesAndSolutions: [
    {
      challenge: {
        en: "Intermittent internet connectivity in rural cultivation facility causing telemetry gaps.",
        id: "Konektivitas internet yang fluktuatif di lokasi budidaya menyebabkan hilangnya data telemetri."
      },
      solution: {
        en: "Implemented local SQLite buffering on edge device with an offline queue syncing to PostgreSQL once reconnected.",
        id: "Menerapkan penyimpanan buffer SQLite lokal pada edge device dengan antrean offline yang sinkron ke PostgreSQL saat online."
      }
    }
  ],
  githubUrl: "https://github.com/bayezsyka/capstone-magsense",
  liveUrl: "https://capstone.sangkolo.my.id",
  image: "/images/mag-sense-preview.svg",
  stats: [
    { label: { en: "Telemetry Latency", id: "Latensi Telemetri" }, value: "< 250ms" },
    { label: { en: "Dual Database", id: "Basis Data Ganda" }, value: "SQLite + PG" },
    { label: { en: "Architecture", id: "Arsitektur" }, value: "Edge-Cloud" }
  ],
  architecturalNote: {
    en: "Software implementation and telecommunications role. Hardware PCB fabrication, YOLOv8 CV inference, and XGBoost ML model training were developed collaboratively with capstone teammates.",
    id: "Kontribusi personal berfokus pada software, API, frontend web, dan telekomunikasi sistem. Fabrikasi PCB mikrokontroler, inferensi CV YOLOv8, dan model ML XGBoost dikembangkan bersama rekan tim capstone."
  }
};
