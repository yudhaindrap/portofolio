import type { ProjectItem } from './projectTypes';

export const edgeSyncProject: ProjectItem = {
  id: "edge-cloud-research",
  number: "02",
  title: "Resilient Edge-Cloud Synchronization Research",
  category: "Research | Edge Computing | IoT | Distributed Systems",
  shortDescription: {
    en: "Resilient Edge-Cloud telemetry synchronization combining multi-protocol messaging and offline recovery.",
    id: "Riset sinkronisasi data Edge-Cloud dengan telemetri multi-protokol dan pemulihan offline berkonsistensi tinggi."
  },
  overview: {
    en: "A research project investigating resilient data synchronization between edge and cloud environments for IoT-based cultivation. Evaluated multi-protocol telemetry, edge-side SQLite buffering, retry mechanisms, and PostgreSQL UPSERT strategies under fault-injected disconnections.",
    id: "Proyek riset arsitektur sinkronisasi data yang tangguh antara edge dan cloud untuk IoT. Mengevaluasi telemetri MQTT, buffer lokal SQLite, mekanisme retry, dan strategi UPSERT PostgreSQL di bawah simulasi pemutusan jaringan."
  },
  context: {
    en: "Academic Research Experiment. Tested via laptop-based logical deployment with 150 automated replay iterations of 24-hour IoT telemetry data.",
    id: "Eksperimen Riset Akademik. Diuji melalui logical deployment berbasis laptop dengan 150 iterasi replay data rekaman sensor 24 jam."
  },
  individualRole: {
    en: [
      "Architected edge-to-cloud synchronization pipeline & retry worker",
      "Developed offline queue manager with SQLite transaction batching",
      "Designed idempotent UPSERT queries to prevent duplicate cloud records",
      "Engineered automated audit scripts verifying data consistency & referential integrity",
      "Analyzed empirical benchmark logs with Python & generated research figures"
    ],
    id: [
      "Merancang pipeline sinkronisasi edge-ke-cloud & pekerja antrean retry",
      "Mengembangkan manajer antrean offline dengan batching transaksi SQLite",
      "Merancang kueri UPSERT idempoten untuk mencegah duplikasi data",
      "Membangun skrip audit otomatis untuk verifikasi konsistensi & integritas relasional",
      "Menganalisis log tolok ukur empiris menggunakan Python & membuat visualisasi data"
    ]
  },
  technologies: [
    "Node.js", "SQLite", "PostgreSQL", "MQTT", "Python", "Matplotlib", "Docker"
  ],
  keyContributions: {
    en: [
      "Executed 150 benchmark replay runs processing 2,800 telemetry samples per run (plus initialization record).",
      "Achieved 100% data completeness with exactly 2,801 verified records across all audit tables.",
      "Guaranteed 0 structural duplicates and 0 foreign-key constraint violations in final post-sync verification."
    ],
    id: [
      "Mengeksekusi 150 iterasi replay tolok ukur memproses 2.800 sampel per run (ditambah 1 record inisialisasi).",
      "Mencapai 100% kelengkapan data dengan tepat 2.801 data terverifikasi di seluruh tabel audit.",
      "Menjamin 0 duplikasi struktural dan 0 pelanggaran foreign-key pada verifikasi akhir pasca-sinkronisasi."
    ]
  },
  challengesAndSolutions: [
    {
      challenge: {
        en: "Simulated packet loss and prolonged disconnections caused duplicate payloads when network resumed.",
        id: "Simulasi packet loss dan pemutusan koneksi menyebabkan duplikasi payload saat jaringan pulih."
      },
      solution: {
        en: "Enforced deterministic client-generated UUIDs with PostgreSQL ON CONFLICT DO UPDATE (UPSERT) clauses.",
        id: "Menerapkan UUID deterministik yang di-generate dari edge dengan klausa PostgreSQL ON CONFLICT DO UPDATE."
      }
    }
  ],
  image: "/images/edge-cloud-benchmark.png",
  stats: [
    { label: { en: "Completeness", id: "Kelengkapan" }, value: "100%" },
    { label: { en: "Benchmark Runs", id: "Iterasi Replay" }, value: "150 Iterations" },
    { label: { en: "Duplicates", id: "Duplikasi" }, value: "0 Records" }
  ],
  architecturalNote: {
    en: "This research experiment was conducted using a laptop-based logical deployment with replayed IoT telemetry data, not a physical Raspberry Pi deployment.",
    id: "Eksperimen riset ini dijalankan menggunakan logical deployment berbasis laptop dengan replayed data telemetri IoT, bukan pengujian fisik Raspberry Pi."
  }
};
