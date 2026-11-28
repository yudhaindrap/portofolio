export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  badgeCode: string;
  date: string;
  driveUrl: string;
  image?: string;
  skills: string[];
  description: {
    en: string;
    id: string;
  };
}

export const certificationsData: CertificationItem[] = [
  {
    id: "cisco-ccna-srwe",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy • Diponegoro University",
    category: "Network & Systems Infrastructure",
    badgeCode: "CISCO-CCNA-SRWE",
    date: "July 2025",
    driveUrl: "https://drive.google.com/file/d/1zEx7XQBHkD_TltslfJmrk_ZmrkH0Cpj7/view?usp=sharing",
    skills: [
      "VLANs & Inter-VLAN Routing",
      "Spanning Tree Protocol (STP)",
      "EtherChannel Aggregation",
      "DHCPv4 & SLAAC",
      "WLAN Security & Configuration",
      "Routing Algorithms & Redundancy"
    ],
    description: {
      en: "Enterprise network architecture curriculum validating proficiency in configuring, troubleshooting, and securing switching, routing, wireless controllers, and VLAN infrastructures.",
      id: "Kurikulum infrastruktur jaringan perusahaan yang memvalidasi kompetensi dalam konfigurasi, pemecahan masalah, dan pengamanan switching, routing, kontroler wireless, serta infrastruktur VLAN."
    }
  },
  {
    id: "huawei-hcia-ai",
    title: "HCIA-AI V3.5 Course (Artificial Intelligence)",
    issuer: "Huawei ICT Academy",
    category: "Artificial Intelligence & Machine Learning",
    badgeCode: "HUAWEI-HCIA-AI-V3.5",
    date: "December 2025",
    driveUrl: "https://drive.google.com/file/d/1o3yFNXHrZxdqmkDXcsipQCEQpeOmTd7T/view?usp=sharing",
    image: "/images/cert-hcia.jpg",
    skills: [
      "Machine Learning Algorithms",
      "Deep Neural Networks",
      "Python AI Data Science",
      "Feature Engineering & Pipelines",
      "Model Evaluation & Metrics",
      "Huawei Ascend AI Ecosystem"
    ],
    description: {
      en: "Comprehensive AI engineering certification covering mathematical foundations of machine learning, deep learning models, supervised/unsupervised training pipelines, and intelligent system deployment.",
      id: "Sertifikasi rekayasa AI komprehensif yang mencakup landasan matematis machine learning, arsitektur deep learning, pipeline pelatihan model terawasi/tanpa pengawasan, dan implementasi sistem cerdas."
    }
  },
  {
    id: "cisco-it-essentials",
    title: "IT Essentials: PC Hardware and Software",
    issuer: "Cisco Networking Academy • Diponegoro University",
    category: "Computer Hardware & Operating Systems",
    badgeCode: "CISCO-ITE-V7.0",
    date: "February 2024",
    driveUrl: "https://drive.google.com/file/d/1l0SkzIxae_8ZkYWHomYCZZe8gtLGmGXD/view?usp=sharing",
    skills: [
      "Computer Architecture & Assembly",
      "OS Configuration & Repair",
      "Local Area Networking (LAN)",
      "System Diagnostics & Security",
      "Preventive Maintenance Protocols",
      "Hardware-Software Interfacing"
    ],
    description: {
      en: "Foundational engineering credential covering internal hardware components, operating system installation and maintenance, network configuration, and enterprise hardware diagnostics.",
      id: "Kredensial rekayasa komputasi fundamental yang mencakup komponen perangkat keras internal, instalasi dan pemeliharaan OS, konfigurasi jaringan lokal, serta diagnostik hardware perusahaan."
    }
  }
];
