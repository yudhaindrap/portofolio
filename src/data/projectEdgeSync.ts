import type { ProjectItem } from './projectTypes';

export const edgeSyncProject: ProjectItem = {
  id: "edge-cloud-research",
  number: "02",
  title: "Dependency-Ordered Idempotent Synchronization for Offline-First Edge-Cloud IoT: A Local Emulation Study with Black Soldier Fly Monitoring Data",
  category: "Research | Distributed Systems | Offline-First IoT",
  shortDescription: {
    en: "An IEEE research study comparing dependency-aware synchronization strategies for Black Soldier Fly monitoring data under emulated network outages.",
    id: "Riset yang dipublikasikan melalui IEEE tentang perbandingan strategi sinkronisasi berbasis dependensi untuk data monitoring Black Soldier Fly dalam simulasi gangguan jaringan."
  },
  overview: {
    en: "This study evaluates three duplicate-safe synchronization strategies for Black Soldier Fly monitoring data: plain INSERT with duplicate-key handling, unordered UPSERT, and dependency-aware UPSERT with parent-before-child ordering. The experiment uses a laptop-based software emulation of 24-hour sensor recordings replayed at 150 times real-time speed, with outages lasting 30, 60, and 120 seconds.",
    id: "Studi ini mengevaluasi tiga strategi sinkronisasi aman-duplikasi untuk data monitoring Black Soldier Fly: INSERT dengan penanganan duplicate-key, UPSERT tanpa pengurutan dependensi, dan UPSERT berbasis dependensi dengan pengiriman parent sebelum child. Eksperimen menggunakan emulasi perangkat lunak berbasis laptop atas rekaman sensor 24 jam yang diputar 150 kali lebih cepat, dengan gangguan jaringan selama 30, 60, dan 120 detik."
  },
  context: {
    en: "IEEE (Institute of Electrical and Electronics Engineers) is the publication organization/venue for this research. The study is a local software emulation, not a live physical edge-cloud deployment.",
    id: "IEEE (Institute of Electrical and Electronics Engineers) merupakan organisasi atau wadah publikasi untuk riset ini. Studi ini berupa emulasi perangkat lunak lokal, bukan deployment edge-cloud fisik secara langsung."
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
      "Compared three duplicate-safe synchronization strategies under 30-, 60-, and 120-second emulated network outages.",
      "Dependency-aware UPSERT reduced median foreign-key rejection events by approximately 85.7% under 60-second outages and 90.4% under 120-second outages compared with unordered UPSERT.",
      "The findings distinguish fewer foreign-key rejections from overall recovery and queue-drain completion; the study is not a comprehensive performance or scalability evaluation."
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
  stats: [
    { label: { en: "Completeness", id: "Kelengkapan" }, value: "100%" },
    { label: { en: "Benchmark Runs", id: "Iterasi Replay" }, value: "150 Iterations" },
    { label: { en: "Duplicates", id: "Duplikasi" }, value: "0 Records" }
  ],
  architecturalNote: {
    en: "The evaluation was conducted through software emulation on a single laptop. It compares synchronization outcomes under controlled outages, but it does not measure comprehensive CPU, memory, network, ordering, or scalability overhead.",
    id: "Evaluasi dilakukan melalui emulasi perangkat lunak pada satu laptop. Studi ini membandingkan hasil sinkronisasi dalam gangguan jaringan yang dikendalikan, tetapi tidak mengukur overhead CPU, memori, jaringan, pengurutan, maupun skalabilitas secara komprehensif."
  }
};
