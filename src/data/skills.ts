export type ImplementationLevel = 
  | 'Direct Implementation' 
  | 'Certified Expertise' 
  | 'Research Evaluated' 
  | 'Development Tool';

export interface SkillItem {
  name: string;
  level: ImplementationLevel;
  highlight: string;
  projectContext: string[];
}

export interface SkillCategory {
  id: string;
  title: { en: string; id: string };
  description: { en: string; id: string };
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "software-web",
    title: { en: "Software & Web Engineering", id: "Software & Web Engineering" },
    description: {
      en: "Full-stack web architecture, responsive reactive interfaces, and scalable REST services.",
      id: "Arsitektur web full-stack, antarmuka reaktif responsif, dan layanan REST yang scalable."
    },
    skills: [
      { name: "React & Vite", level: "Direct Implementation", highlight: "Component state, custom hooks, SPA lifecycle", projectContext: ["Mag-Sense", "Desa Gosono", "Portfolio"] },
      { name: "TypeScript / JavaScript", level: "Direct Implementation", highlight: "Type-safe development, async programming", projectContext: ["All Projects"] },
      { name: "Node.js & Express", level: "Direct Implementation", highlight: "Modular REST routing, middleware, auth", projectContext: ["Mag-Sense", "Note App API"] },
      { name: "Tailwind CSS", level: "Direct Implementation", highlight: "Modern utility styling, dark mode, responsive UX", projectContext: ["Mag-Sense", "Desa Gosono"] },
      { name: "WebSockets & Socket.IO", level: "Direct Implementation", highlight: "Bi-directional real-time telemetry streaming", projectContext: ["Mag-Sense Web Platform"] }
    ]
  },
  {
    id: "networking",
    title: { en: "Computer Networks & Infrastructure", id: "Jaringan Komputer & Infrastruktur" },
    description: {
      en: "Enterprise network design, routing protocols, switching, and hardware maintenance (Cisco CCNA & ITE).",
      id: "Desain jaringan enterprise, protokol routing, switching, dan pemeliharaan hardware (Cisco CCNA & ITE)."
    },
    skills: [
      { name: "Switching & Routing (CCNA)", level: "Certified Expertise", highlight: "Inter-VLAN routing, OSPF, static routes", projectContext: ["Cisco CCNA Certified"] },
      { name: "VLANs & Trunking (802.1Q)", level: "Certified Expertise", highlight: "Subnetting, STP, EtherChannel aggregation", projectContext: ["Cisco CCNA Certified"] },
      { name: "Wireless LAN (WLAN)", level: "Certified Expertise", highlight: "WPA2/WPA3 enterprise security & controllers", projectContext: ["Cisco CCNA Certified"] },
      { name: "DHCPv4, SLAAC & IPv6", level: "Certified Expertise", highlight: "Address allocation & network services", projectContext: ["Cisco CCNA Certified"] },
      { name: "PC Hardware & OS Diagnostics", level: "Certified Expertise", highlight: "Hardware troubleshooting, OS configuration", projectContext: ["Cisco IT Essentials Certified"] },
      { name: "Cisco Packet Tracer", level: "Certified Expertise", highlight: "Enterprise network simulation & topology design", projectContext: ["UNDIP Laboratory & CCNA"] }
    ]
  },
  {
    id: "ai-ml",
    title: { en: "Artificial Intelligence & Machine Learning", id: "Kecerdasan Buatan & Machine Learning" },
    description: {
      en: "Machine learning model pipelines, predictive analytics, and deep learning fundamentals (Huawei HCIA-AI).",
      id: "Pipeline model machine learning, analitik prediktif, dan fondasi deep learning (Huawei HCIA-AI)."
    },
    skills: [
      { name: "Machine Learning (HCIA-AI)", level: "Certified Expertise", highlight: "Supervised/unsupervised algorithms, evaluation", projectContext: ["Huawei HCIA-AI Certified"] },
      { name: "XGBoost & Scikit-Learn", level: "Direct Implementation", highlight: "Regression models for harvest prediction", projectContext: ["Mag-Sense Platform"] },
      { name: "Python for Data Science", level: "Direct Implementation", highlight: "NumPy, Pandas, model inference pipelines", projectContext: ["HCIA-AI & Mag-Sense"] },
      { name: "Deep Learning Foundations", level: "Certified Expertise", highlight: "Neural networks, gradient descent, loss functions", projectContext: ["Huawei HCIA-AI Certified"] },
      { name: "Data Preprocessing & Validation", level: "Direct Implementation", highlight: "Feature engineering, scaling, train/test split", projectContext: ["Mag-Sense & Research"] }
    ]
  },
  {
    id: "distributed-db",
    title: { en: "Databases & Distributed Systems", id: "Basis Data & Sistem Terdistribusi" },
    description: {
      en: "Relational persistence, offline transactional queues, and idempotent cloud synchronization (IEEE Research).",
      id: "Persistensi relasional, antrean transaksi offline, dan sinkronisasi cloud idempoten (Riset IEEE)."
    },
    skills: [
      { name: "PostgreSQL", level: "Direct Implementation", highlight: "Relational schemas, foreign-keys, ON CONFLICT", projectContext: ["Mag-Sense", "IEEE Research"] },
      { name: "SQLite Buffer Database", level: "Research Evaluated", highlight: "ACID local persistence for intermittent connectivity", projectContext: ["IEEE Research", "Mag-Sense"] },
      { name: "Idempotent UPSERT Sync", level: "Research Evaluated", highlight: "Zero-duplicate replay reconciliation protocol", projectContext: ["IEEE Publication"] },
      { name: "Dependency-Ordered Queuing", level: "Research Evaluated", highlight: "Integrity-preserving transactional sync queues", projectContext: ["IEEE Publication"] },
      { name: "Supabase Cloud Database", level: "Direct Implementation", highlight: "Managed cloud Postgres, auth & public APIs", projectContext: ["Desa Gosono Portal"] }
    ]
  },
  {
    id: "devops-tools",
    title: { en: "Engineering Tools & DevOps", id: "Peralatan Rekayasa & DevOps" },
    description: {
      en: "Version control, containerized environments, API testing, and continuous workflows.",
      id: "Kontrol versi, lingkungan terkontainerisasi, pengujian API, dan workflow berkelanjutan."
    },
    skills: [
      { name: "Git & GitHub", level: "Development Tool", highlight: "Branching workflows, atomic commits, releases", projectContext: ["All Repositories"] },
      { name: "Docker", level: "Development Tool", highlight: "Containerized development & service testing", projectContext: ["Mag-Sense Services"] },
      { name: "Postman & REST Client", level: "Development Tool", highlight: "API endpoint validation & regression tests", projectContext: ["Backend Services"] },
      { name: "Linux / Bash Shell", level: "Development Tool", highlight: "System administration & automation scripting", projectContext: ["Infrastructure & Deployments"] }
    ]
  }
];
