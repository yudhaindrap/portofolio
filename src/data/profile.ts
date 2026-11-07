export interface ProfileData {
  name: string;
  shortName: string;
  university: string;
  faculty: string;
  major: string;
  enrollmentYear: number;
  positioning: string;
  tagline: string;
  secondaryTagline: string;
  bio: {
    en: string;
    id: string;
  };
  narrative: {
    en: string[];
    id: string[];
  };
  socials: {
    github: string;
    linkedin: string;
    email: string;
    location: string;
  };
  metrics: {
    label: { en: string; id: string };
    value: string;
    sublabel: { en: string; id: string };
    icon: string;
  }[];
}

export const profileData: ProfileData = {
  name: "Yudha Indra Praja",
  shortName: "Yudha",
  university: "Universitas Diponegoro (UNDIP)",
  faculty: "Fakultas Teknik",
  major: "Computer Engineering (Teknik Komputer)",
  enrollmentYear: 2023,
  positioning: "Computer Engineering Student | Software Engineering | Web Development | IoT & Edge-Cloud Computing",
  tagline: "Building intelligent digital systems that connect software, devices, and data.",
  secondaryTagline: "Engineering Digital Experiences. Connecting the Physical and Digital World.",
  bio: {
    en: "I am a Computer Engineering student at Universitas Diponegoro with an active focus on software engineering, web development, Internet of Things, and connected intelligent systems.",
    id: "Saya mahasiswa Teknik Komputer di Universitas Diponegoro yang berfokus pada software engineering, pengembangan web, Internet of Things, dan sistem cerdas terhubung."
  },
  narrative: {
    en: [
      "My technical interests focus on building digital systems that integrate frontend applications, backend services, databases, real-time communication, and connected devices.",
      "Through academic projects and research activities, I have gained hands-on experience working with full-stack web applications, REST API integration, database management, IoT communication protocols (MQTT, WebSockets), and Edge-Cloud synchronization architectures.",
      "I am passionate about creating practical technology solutions that bridge the physical and digital worlds through reliable, scalable, and resilient software architectures."
    ],
    id: [
      "Minat teknis saya berfokus pada pembangunan sistem digital yang mengintegrasikan aplikasi frontend, layanan backend, basis data, komunikasi real-time, dan perangkat terhubung.",
      "Melalui berbagai proyek akademik dan riset, saya memiliki pengalaman langsung dalam pengembangan aplikasi web full-stack, integrasi REST API, manajemen basis data, protokol komunikasi IoT (MQTT, WebSocket), serta arsitektur sinkronisasi Edge-Cloud.",
      "Saya berdedikasi membangun solusi teknologi aplikatif yang menjembatani dunia fisik dan digital melalui arsitektur perangkat lunak yang andal, scalable, dan tangguh."
    ]
  },
  socials: {
    github: "https://github.com/yudhaindrap",
    linkedin: "https://linkedin.com/in/yudha-indra-praja",
    email: "yudhaindrapraja@gmail.com",
    location: "Semarang, Indonesia"
  },
  metrics: [
    {
      label: { en: "Academic Journey", id: "Pendidikan" },
      value: "2023",
      sublabel: { en: "UNDIP Computer Engineering", id: "Teknik Komputer UNDIP" },
      icon: "calendar"
    },
    {
      label: { en: "Featured Systems", id: "Sistem Unggulan" },
      value: "3+",
      sublabel: { en: "Architected & Deployed", id: "Dikembangkan & Diuji" },
      icon: "code"
    },
    {
      label: { en: "Sync Benchmark Replays", id: "Replay Tolok Ukur" },
      value: "150+",
      sublabel: { en: "Telemetry Audit Runs", id: "Iterasi Uji Telemetri" },
      icon: "cpu"
    },
    {
      label: { en: "Audit Completeness", id: "Kelengkapan Data" },
      value: "100%",
      sublabel: { en: "Zero Duplicate Records", id: "Tanpa Duplikasi / Anomali" },
      icon: "shield"
    }
  ]
};
