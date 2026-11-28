export interface ResearchItem {
  id: string;
  title: string;
  venue: string;
  status: { en: string; id: string };
  category: string;
  topics: string[];
  abstract: { en: string; id: string };
  objectives: { en: string[]; id: string[] };
  technicalApproach: {
    protocol: string;
    description: { en: string; id: string };
  }[];
  verifiedFindings: { en: string[]; id: string[] };
}

export const featuredResearch: ResearchItem = {
  id: "ieee-dependency-ordered-sync",
  title: "Dependency-Ordered Idempotent Synchronization for Offline-First Edge-Cloud IoT: A Local Emulation Study with Black Soldier Fly Monitoring Data",
  venue: "IEEE (Institute of Electrical and Electronics Engineers)",
  status: {
    en: "Forthcoming / Accepted to Appear in IEEE",
    id: "Segera Terbit / Diterima di Jurnal IEEE"
  },
  category: "Distributed Systems & Offline-First Database Synchronization",
  topics: [
    "IEEE Publication",
    "Offline-First Architecture",
    "Dependency-Ordered Sync",
    "Idempotent UPSERT",
    "Local Emulation Study",
    "Network Partition Resilience",
    "SQLite Transactional Buffer",
    "Black Soldier Fly Telemetry"
  ],
  abstract: {
    en: "This research presents a formal software engineering architecture and protocol for dependency-ordered idempotent synchronization in offline-first edge-cloud systems. Evaluated via a rigorous local emulation study with real-world Black Soldier Fly (Hermetia illucens) microclimate telemetry, the proposed mechanism uses SQLite transactional buffers on the edge node and ordered idempotent UPSERT workers towards cloud PostgreSQL, guaranteeing 100% data completeness with zero foreign-key violations during intermittent network blackouts.",
    id: "Penelitian ini menyajikan arsitektur dan protokol rekayasa perangkat lunak untuk sinkronisasi idempoten berurutan (dependency-ordered idempotent synchronization) pada sistem edge-cloud offline-first. Dievaluasi melalui studi emulasi lokal yang ketat dengan data telemetri mikroklimat budidaya Black Soldier Fly (maggot BSF) riil di lapangan, mekanisme ini memanfaatkan antrean transaksi SQLite pada node edge dan pekerja UPSERT idempoten ke cloud PostgreSQL, menjamin kelengkapan data 100% tanpa pelanggaran integritas foreign-key saat terjadi pemadaman jaringan berkepanjangan."
  },
  objectives: {
    en: [
      "Formulate a dependency-ordered queuing algorithm that respects entity-relationship constraints during offline batch buffering.",
      "Implement idempotent PostgreSQL reconciliation using ON CONFLICT DO UPDATE to eliminate duplicate telemetry anomalies.",
      "Conduct a local network partition emulation study benchmarking recovery latency, packet completeness, and CPU/memory overhead under realistic drop rates."
    ],
    id: [
      "Merumuskan algoritma antrean terurut dependensi yang mematuhi batasan relasi entitas basis data selama penampungan offline.",
      "Mengimplementasikan rekonsiliasi PostgreSQL idempoten dengan klausa ON CONFLICT DO UPDATE untuk mengeliminasi anomali duplikasi data.",
      "Melakukan studi emulasi partisi jaringan lokal untuk mengukur latensi pemulihan, kelengkapan paket data, dan beban CPU/RAM pada tingkat gangguan jaringan yang realistis."
    ]
  },
  technicalApproach: [
    {
      protocol: "Offline-First Local SQLite Queue",
      description: {
        en: "Persistent ACID-compliant transactional buffers on the edge worker store metrics, logs, and actuator states sequentially when WAN connectivity drops.",
        id: "Penyimpanan buffer transaksional ACID lokal pada node edge menampung data metrik, log, dan status sistem secara berurutan saat koneksi internet terputus."
      }
    },
    {
      protocol: "Dependency-Ordered Serialization",
      description: {
        en: "Reconciliation packets are serialized following strict foreign-key dependencies (box -> metrics -> alarms) to eliminate orphan rows upon network restoration.",
        id: "Paket rekonsiliasi diserialisasi mengikuti hierarki dependensi kunci relasional untuk mencegah eror orphan rows saat koneksi pulih."
      }
    },
    {
      protocol: "Idempotent UPSERT Reconciliation",
      description: {
        en: "Cloud PostgreSQL ingestion applies deterministic idempotency tokens, ensuring replay workers can re-transmit without duplicating records or corrupting aggregate metrics.",
        id: "Proses penulisan pada PostgreSQL cloud menerapkan token idempoten deterministik, memastikan worker dapat mengulang transmisi tanpa menduplikasi baris data."
      }
    }
  ],
  verifiedFindings: {
    en: [
      "150 experimental automated replay runs completed across 24-hour telemetry datasets.",
      "2,801 expected records per table verified with 100% data completeness post-sync.",
      "0 structural duplicate rows and 0 foreign-key constraint violations in final audit."
    ],
    id: [
      "150 iterasi pengujian replay otomatis berhasil diselesaikan pada dataset telemetri 24 jam.",
      "2.801 data per tabel terverifikasi dengan 100% kelengkapan data pasca-sinkronisasi.",
      "0 duplikasi data struktural dan 0 pelanggaran batasan foreign-key pada audit akhir."
    ]
  }
};

