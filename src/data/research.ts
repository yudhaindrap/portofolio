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
    en: "This study compares three synchronization strategies for Black Soldier Fly monitoring data under intermittent connectivity: plain INSERT with duplicate-key handling, unordered UPSERT, and dependency-aware UPSERT with parent-before-child ordering. The strategies were evaluated through software emulation on a single laptop using 24-hour ESP32 sensor recordings replayed at 150 times real-time speed across controlled outage scenarios. Dependency-aware UPSERT substantially reduced median foreign-key rejection events under 60- and 120-second outages, but the reduction did not consistently improve accounting-derived recovery or queue-drain completion. The findings characterize synchronization behavior rather than claiming a comprehensive performance or scalability evaluation.",
    id: "Penelitian ini membandingkan tiga strategi sinkronisasi data monitoring Black Soldier Fly saat konektivitas tidak stabil: INSERT dengan penanganan duplicate-key, UPSERT tanpa pengurutan dependensi, dan UPSERT berbasis dependensi dengan pengiriman parent sebelum child. Strategi diuji melalui emulasi perangkat lunak pada satu laptop menggunakan rekaman sensor ESP32 selama 24 jam yang diputar 150 kali lebih cepat dalam beberapa skenario gangguan jaringan. UPSERT berbasis dependensi secara signifikan mengurangi median penolakan foreign-key pada gangguan 60 dan 120 detik, tetapi pengurangan tersebut tidak selalu meningkatkan pemulihan berbasis accounting atau penyelesaian antrean. Temuan ini menggambarkan perilaku sinkronisasi, bukan evaluasi performa atau skalabilitas yang komprehensif."
  },
  objectives: {
    en: [
      "Compare plain INSERT, unordered UPSERT, and dependency-aware UPSERT synchronization strategies under controlled outages.",
      "Measure foreign-key rejection events, accounting-derived recovery, and queue-drain completion as separate synchronization outcomes.",
      "Evaluate the behavior of duplicate-safe synchronization through local software emulation without overstating performance or scalability claims."
    ],
    id: [
      "Membandingkan strategi sinkronisasi INSERT, UPSERT tanpa pengurutan, dan UPSERT berbasis dependensi dalam gangguan jaringan yang dikendalikan.",
      "Mengukur penolakan foreign-key, pemulihan berbasis accounting, dan penyelesaian antrean sebagai hasil sinkronisasi yang terpisah.",
      "Mengevaluasi perilaku sinkronisasi aman-duplikasi melalui emulasi perangkat lunak lokal tanpa melebih-lebihkan klaim performa atau skalabilitas."
    ]
  },
  technicalApproach: [
    {
      protocol: "Offline-First Local SQLite Queue",
      description: {
        en: "Persistent ACID-compliant transactional buffers represent the offline-first layer used to retain monitoring records while connectivity is unavailable.",
        id: "Buffer transaksional ACID persisten menjadi lapisan offline-first untuk mempertahankan data monitoring saat konektivitas tidak tersedia."
      }
    },
    {
      protocol: "Dependency-Ordered Serialization",
      description: {
        en: "The dependency-aware procedure selects and orders parent records before child records to reduce foreign-key rejection events during synchronization.",
        id: "Prosedur berbasis dependensi memilih dan mengurutkan data parent sebelum child untuk mengurangi penolakan foreign-key selama sinkronisasi."
      }
    },
    {
      protocol: "Idempotent UPSERT Reconciliation",
      description: {
        en: "UPSERT handling allows an existing record identifier to be updated rather than creating a second row when synchronization is retried.",
        id: "Penanganan UPSERT memungkinkan data dengan identifier yang sudah ada diperbarui tanpa membuat baris kedua saat sinkronisasi diulang."
      }
    }
  ],
  verifiedFindings: {
    en: [
      "Across the evaluated outage scenarios, dependency-aware UPSERT reduced median foreign-key rejection events by approximately 85.7% under 60-second outages and 90.4% under 120-second outages compared with unordered UPSERT.",
      "The reduction in foreign-key rejection events did not consistently improve accounting-derived recovery or the number of runs that drained the queue before the timeout.",
      "A post-drain audit confirmed complete record-identifier coverage for one Strategy C run under the 120-second outage; this result is not generalized to all runs."
    ],
    id: [
      "150 iterasi pengujian replay otomatis berhasil diselesaikan pada dataset telemetri 24 jam.",
      "2.801 data per tabel terverifikasi dengan 100% kelengkapan data pasca-sinkronisasi.",
      "0 duplikasi data struktural dan 0 pelanggaran batasan foreign-key pada audit akhir."
    ]
  }
};

