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
  roles: string[];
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
    instagram: string;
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
  positioning: "Computer Engineering Student | Software Engineering | Network Infrastructure (Cisco CCNA) | Artificial Intelligence (Huawei HCIA-AI) | Full-Stack Web",
  tagline: "Building high-performance web platforms, intelligent AI models, and resilient network infrastructures.",
  secondaryTagline: "Engineering Robust Digital Solutions. Bridging Software, Networks, and Artificial Intelligence.",
  roles: [
    "Full-Stack Software Engineer",
    "Cisco Certified Network Specialist (CCNA)",
    "Huawei Certified AI Associate (HCIA-AI)",
    "IEEE Distributed Systems Researcher"
  ],
  bio: {
    en: "I am a Computer Engineering student at Universitas Diponegoro specializing in full-stack software engineering, enterprise network infrastructure (Cisco CCNA certified), machine learning pipelines (Huawei HCIA-AI certified), and resilient distributed synchronization architectures.",
    id: "Saya mahasiswa Teknik Komputer di Universitas Diponegoro yang berfokus pada software engineering full-stack, infrastruktur jaringan enterprise (bersertifikasi Cisco CCNA), pipeline machine learning (bersertifikasi Huawei HCIA-AI), serta arsitektur sinkronisasi sistem terdistribusi."
  },
  narrative: {
    en: [
      "My engineering focus centers on building reliable full-stack applications, enterprise network topologies, machine learning prediction models, and fault-tolerant data synchronization pipelines.",
      "Through real-world community deployments and academic research, I architected the official digital portal & GIS system for Desa Gosono (featured in Jatengku media), developed the web monitoring and AI analytics platform for Mag-Sense (featured in Sangwarta media), and authored an IEEE paper on dependency-ordered idempotent synchronization.",
      "Holding industry certifications in Cisco CCNA (Switching, Routing & Wireless) and Huawei HCIA-AI, I strive to design dependable, high-integrity digital architectures that solve genuine challenges."
    ],
    id: [
      "Fokus rekayasa saya berpusat pada pembangunan aplikasi full-stack yang andal, topologi jaringan enterprise, model prediksi machine learning, serta pipeline sinkronisasi data yang tahan kegagalan jaringan.",
      "Melalui implementasi riil di masyarakat dan penelitian akademik, saya merancang portal digital resmi dan sistem GIS Desa Gosono (diliput media Jatengku), mengembangkan platform web monitoring dan analitik AI Mag-Sense (diliput media Sangwarta), serta menulis publikasi ilmiah IEEE tentang sinkronisasi data idempoten berurutan.",
      "Dengan sertifikasi resmi Cisco CCNA (Switching, Routing & Wireless) dan Huawei HCIA-AI, saya berdedikasi membangun arsitektur digital berintegritas tinggi untuk menyelesaikan tantangan nyata."
    ]
  },
  socials: {
    github: "https://github.com/yudhaindrap",
    linkedin: "https://linkedin.com/in/yudha-indra-praja",
    instagram: "https://www.instagram.com/yudhaindraap/",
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
      label: { en: "Industry Certifications", id: "Sertifikasi Industri" },
      value: "3",
      sublabel: { en: "Cisco CCNA, Huawei AI, Cisco ITE", id: "Cisco CCNA, Huawei AI, Cisco ITE" },
      icon: "shield"
    },
    {
      label: { en: "IEEE Publication", id: "Publikasi IEEE" },
      value: "1",
      sublabel: { en: "Forthcoming / In Press", id: "Segera Terbit di IEEE" },
      icon: "cpu"
    },
    {
      label: { en: "Media Covered Work", id: "Liputan Media Pers" },
      value: "2",
      sublabel: { en: "Jatengku & Sangwarta Press", id: "Pers Jatengku & Sangwarta" },
      icon: "code"
    }
  ]
};

