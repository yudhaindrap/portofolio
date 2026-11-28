import type { ProjectItem } from './projectTypes';

export const desaGosonoProject: ProjectItem = {
  id: "desa-gosono",
  number: "03",
  title: "Desa Gosono — Village Information Portal",
  category: "Web Development | Community Project | KKN",
  shortDescription: {
    en: "Official community web portal and GIS administrative directory for Desa Gosono, Boyolali.",
    id: "Portal web informasi desa dan direktori administratif GIS resmi untuk Desa Gosono, Boyolali."
  },
  overview: {
    en: "A comprehensive public information website developed during the Universitas Diponegoro Community Service Program (KKN) for Desa Gosono, Boyolali. The portal features administrative profiles, village news, public transparency disclosures, and interactive GIS territory maps.",
    id: "Website informasi publik komprehensif yang dikembangkan dalam rangka Kuliah Kerja Nyata (KKN) Universitas Diponegoro Tim II di Desa Gosono, Boyolali. Menyajikan profil wilayah, transparansi pelayanan, berita, dan peta administrasi GIS interaktif."
  },
  context: {
    en: "Desa Gosono, Kecamatan Wonosegoro, Kabupaten Boyolali — KKN UNDIP Tim 7, Posko Dusun Bedoyo.",
    id: "Desa Gosono, Kecamatan Wonosegoro, Kabupaten Boyolali — KKN UNDIP Tim 7, Posko Dusun Bedoyo."
  },
  individualRole: {
    en: [
      "Web platform development and UI architecture",
      "TypeScript and component-driven interface development",
      "Supabase cloud backend and database configuration",
      "Responsive optimization for mobile and rural bandwidth",
      "Domain and deployment orchestration"
    ],
    id: [
      "Pengembangan platform web dan arsitektur UI",
      "Pengembangan antarmuka berbasis komponen TypeScript",
      "Konfigurasi database cloud Supabase dan autentikasi",
      "Optimasi responsif untuk perangkat mobile dan koneksi internet desa",
      "Manajemen domain dan penerapan deployment"
    ]
  },
  technologies: [
    "TypeScript", "React", "Supabase", "Tailwind CSS", "Vite"
  ],
  keyContributions: {
    en: [
      "Designed clear, accessible navigation structured for both local residents and external administrative visitors.",
      "Integrated interactive GIS territory maps and public demographic disclosures.",
      "Delivered a live, production-grade portal directly serving the village community."
    ],
    id: [
      "Merancang navigasi yang mudah diakses bagi warga desa dan pengunjung administratif publik.",
      "Mengintegrasikan peta wilayah GIS interaktif dan transparansi data demografi.",
      "Menyediakan portal aktif production yang dapat diakses langsung oleh masyarakat desa."
    ]
  },
  challengesAndSolutions: [
    {
      challenge: {
        en: "Ensuring smooth page delivery on rural cellular networks with high latency.",
        id: "Memastikan pemuatan halaman cepat pada jaringan seluler pedesaan dengan latensi tinggi."
      },
      solution: {
        en: "Optimized static asset bundles, converted imagery to WebP, and utilized aggressive edge CDN caching.",
        id: "Mengoptimasi bundel statis, mengonversi gambar ke WebP, dan menerapkan caching CDN edge."
      }
    }
  ],
  githubUrl: "https://github.com/Desa-Gosono/webdesa",
  liveUrl: "https://desagosonoboyolali.com",
  pressUrl: "https://jatengku.com/?p=24857",
  pressSource: "Jatengku.com",
  image: "/images/desa-gosono-penyerahan.jpg",
  stats: [
    { label: { en: "Media Press", id: "Liputan Media" }, value: "Jatengku.com" },
    { label: { en: "Community Impact", id: "Dampak Desa" }, value: "Public Portal" },
    { label: { en: "Platform", id: "Platform" }, value: "TypeScript + Supabase" },
    { label: { en: "Context", id: "Konteks" }, value: "KKN UNDIP" }
  ],
  architecturalNote: {
    en: "Developed as a team community service initiative under KKN UNDIP Tim 7 Posko Dusun Bedoyo, focusing on verified deliverables and public transparency.",
    id: "Dikembangkan sebagai inisiatif pengabdian masyarakat tim KKN UNDIP Tim 7 Posko Dusun Bedoyo dengan luaran terverifikasi untuk keterbukaan informasi publik."
  }
};
