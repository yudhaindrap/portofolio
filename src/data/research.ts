export interface ResearchItem {
  id: string;
  title: string;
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
  id: "edge-web-monitoring",
  title: "Design of an Edge-Web Real-Time Monitoring Architecture for Black Soldier Fly Maggot Cultivation Using MQTT, WebSocket, WebRTC, and Offline Synchronization",
  status: {
    en: "Research in Progress",
    id: "Riset Sedang Berjalan"
  },
  category: "Edge Computing & Distributed Systems Architecture",
  topics: [
    "Edge-Cloud Architecture",
    "IoT Telemetry",
    "Real-Time Monitoring",
    "MQTT Protocol",
    "WebSocket Streams",
    "WebRTC Video",
    "Offline Synchronization",
    "Data Reliability & UPSERT"
  ],
  abstract: {
    en: "This research investigates a resilient software and telecommunications architecture for real-time environmental monitoring in smart agriculture. By combining localized edge processing (SQLite + local MQTT) with cloud synchronization (PostgreSQL), the architecture maintains full monitoring fidelity and operational continuity even during prolonged rural connectivity blackouts.",
    id: "Riset ini mengkaji arsitektur perangkat lunak dan telekomunikasi tangguh untuk pemantauan lingkungan real-time pada pertanian cerdas. Menggabungkan komputasi edge lokal (SQLite + MQTT lokal) dengan sinkronisasi cloud (PostgreSQL), arsitektur ini mempertahankan kontinuitas operasional dan kelengkapan data saat pemadaman jaringan."
  },
  objectives: {
    en: [
      "Design an edge-to-web telemetry bridge minimizing latency for microclimate sensor readings.",
      "Formulate a zero-loss offline synchronization mechanism using local SQLite transactional queues.",
      "Achieve idempotent UPSERT data reconciliation in cloud PostgreSQL to guarantee referential integrity."
    ],
    id: [
      "Merancang jembatan telemetri edge-ke-web yang meminimalkan latensi pembacaan sensor mikroklimat.",
      "Merumuskan mekanisme sinkronisasi offline tanpa kehilangan data menggunakan antrean transaksi SQLite lokal.",
      "Mencapai rekonsiliasi data UPSERT yang idempoten pada PostgreSQL cloud untuk menjamin integritas relasional."
    ]
  },
  technicalApproach: [
    {
      protocol: "MQTT Telemetry",
      description: {
        en: "Lightweight pub/sub messaging for high-frequency sensor readings between ESP32 microcontrollers and the local edge broker.",
        id: "Protokol pub/sub ringan untuk pembacaan sensor frekuensi tinggi antara mikrokontroler ESP32 dan broker edge lokal."
      }
    },
    {
      protocol: "WebSocket / Socket.IO",
      description: {
        en: "Bi-directional real-time socket events streaming telemetry updates to client dashboards and broadcasting actuator status changes.",
        id: "Event soket real-time dua arah yang mengalirkan pembaruan telemetri ke dashboard klien dan menyiarkan perubahan status aktuator."
      }
    },
    {
      protocol: "Offline Buffer & UPSERT",
      description: {
        en: "Edge-side SQLite persistence layer buffering readings during outages, syncing via batch retry workers with PostgreSQL ON CONFLICT DO UPDATE.",
        id: "Lapisan persistensi SQLite lokal yang menampung data saat jaringan terputus, menyinkronkan via pekerja batch retry dengan PostgreSQL UPSERT."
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
