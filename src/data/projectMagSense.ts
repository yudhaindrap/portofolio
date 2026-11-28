import type { ProjectItem } from './projectTypes';

export const magSenseProject: ProjectItem = {
  id: "mag-sense",
  number: "01",
  title: "MAG-SENSE — Intelligent Web Platform & AI Analytics",
  category: "Full-Stack Web | AI Analytics | Distributed Systems",
  shortDescription: {
    en: "Full-stack monitoring platform, data synchronization, and machine learning analytics for Black Soldier Fly cultivation.",
    id: "Platform web monitoring full-stack, sinkronisasi data, dan analitik machine learning untuk budidaya maggot BSF."
  },
  overview: {
    en: "Mag-Sense is an integrated web monitoring and AI analytics platform developed for Black Soldier Fly cultivation at Pesantren Al-Anwar Pakijangan, Brebes (featured in Sangwarta media). It unifies environmental telemetry streaming, predictive ML harvesting models, historical time-series analytics, and offline-first database synchronization.",
    id: "Mag-Sense adalah platform web monitoring dan analitik AI terpadu untuk budidaya maggot BSF di Pesantren Al-Anwar Pakijangan, Brebes (diliput media Sangwarta). Menyatukan visualisasi telemetri real-time, model machine learning estimasi panen, analitik data historis, serta sinkronisasi basis data offline-first."
  },
  context: {
    en: "Pesantren Al-Anwar, Pakijangan, Brebes — Covered by Sangwarta Media.",
    id: "Pondok Pesantren Al-Anwar, Pakijangan, Brebes — Diliput Media Sangwarta."
  },
  individualRole: {
    en: [
      "Full-stack web software architecture and telecommunication data pipeline",
      "Frontend web dashboard development with React, Vite, and Tailwind CSS",
      "Backend REST API and real-time streaming services with Node.js and Express",
      "Machine learning inference pipeline integration (XGBoost prediction service)",
      "Dual database synchronization (local SQLite buffer to central PostgreSQL)",
      "High-throughput WebSocket/Socket.IO event broadcasting"
    ],
    id: [
      "Arsitektur perangkat lunak web full-stack dan pipeline data telekomunikasi",
      "Pengembangan dashboard web frontend dengan React, Vite, dan Tailwind CSS",
      "Layanan backend REST API dan streaming real-time dengan Node.js dan Express",
      "Integrasi pipeline inferensi machine learning (layanan prediksi XGBoost)",
      "Sinkronisasi basis data ganda (buffer lokal SQLite ke PostgreSQL terpusat)",
      "Broadcasting event real-time berkecepatan tinggi dengan WebSocket/Socket.IO"
    ]
  },
  technologies: [
    "React", "Vite", "Node.js", "Express", 
    "PostgreSQL", "SQLite", "Python", "XGBoost", "Socket.IO", "Docker"
  ],
  keyContributions: {
    en: [
      "Engineered real-time web monitoring dashboard rendering continuous microclimate trends and harvest predictions.",
      "Architected offline-first database pipeline guaranteeing zero data loss during rural connectivity blackouts.",
      "Integrated Python AI prediction microservice communicating with Node.js backend for harvest recommendations."
    ],
    id: [
      "Membangun dashboard web monitoring real-time yang memvisualisasikan tren mikroklimat dan prediksi panen.",
      "Merancang arsitektur basis data offline-first yang menjamin kelengkapan data saat pemadaman jaringan pedesaan.",
      "Mengintegrasikan microservice prediksi AI Python dengan backend Node.js untuk rekomendasi budidaya."
    ]
  },
  challengesAndSolutions: [
    {
      challenge: {
        en: "Intermittent internet connectivity in rural pesantren facility causing telemetry gaps.",
        id: "Konektivitas internet yang fluktuatif di lokasi pesantren pedesaan menyebabkan kekosongan data."
      },
      solution: {
        en: "Implemented local SQLite transactional queue on edge server with automated idempotent replay worker to cloud PostgreSQL upon reconnection.",
        id: "Menerapkan antrean transaksi SQLite lokal pada server edge dengan worker replay idempoten otomatis ke cloud PostgreSQL saat koneksi tersambung kembali."
      }
    }
  ],
  githubUrl: "https://github.com/bayezsyka/capstone-magsense",
  liveUrl: "https://capstone.sangkolo.my.id",
  pressUrl: "https://sangwarta.id/berita/mahasiswa-undip-kembangkan-mag-sense-budidaya-maggot?v=241&ref=share",
  pressSource: "Sangwarta.id",
  image: "/images/mag-sense-media.png",
  stats: [
    { label: { en: "Media Press", id: "Liputan Media" }, value: "Sangwarta.id" },
    { label: { en: "Telemetry Latency", id: "Latensi Telemetri" }, value: "< 250ms" },
    { label: { en: "Dual Database", id: "Basis Data Ganda" }, value: "SQLite + PG" },
    { label: { en: "AI Model", id: "Model AI" }, value: "XGBoost" }
  ],
  architecturalNote: {
    en: "Personal engineering contribution focused on full-stack web software, machine learning integration, and distributed data synchronization. Embedded hardware fabrication was developed collaboratively with capstone teammates.",
    id: "Kontribusi personal berfokus pada software web full-stack, integrasi machine learning, dan sinkronisasi data terdistribusi. Fabrikasi hardware mikrokontroler dikerjakan bersama tim capstone."
  }
};
