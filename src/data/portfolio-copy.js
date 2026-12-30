const content = {
  id: {
    role: "Fullstack Developer",
    description: "Saya mengembangkan aplikasi full-stack, platform IoT, dan integrasi AI.",
    more: "Selengkapnya", otherProjects: "Proyek lainnya",
    featured: "Proyek unggulan",
    featuredIntro: "Pilihan proyek pengembangan full-stack, IoT, dan AI.",
    personal: "Proyek pribadi",
    company: "Proyek perusahaan · Hexacode",
    bnh: "Pendataan warga dengan OCR KTP lokal, pemeriksaan manual, akses berbasis role, dan laporan wilayah.",
    simulator: "Simulator perangkat GPS dan sensor IoT untuk menguji telemetri, koneksi terputus, dan pemulihan perangkat.",
  },
  en: {
    role: "Fullstack Developer",
    description: "I develop full-stack applications, IoT platforms, and AI integrations.",
    more: "Show more", otherProjects: "More projects",
    featured: "Selected work",
    featuredIntro: "Selected full-stack, IoT and AI development projects.",
    personal: "Personal project",
    company: "Company project · Hexacode",
    bnh: "Resident management with local ID-card OCR, manual review, role-based access, and regional reports.",
    simulator: "GPS and IoT device simulation for testing telemetry, connection loss, and device recovery.",
  },
  zh: {
    role: "全栈软件工程师",
    description: "我开发全栈应用、物联网平台与 AI 集成。",
    more: "展开更多", otherProjects: "更多项目",
    featured: "精选项目", featuredIntro: "精选全栈、物联网和 AI 开发项目。",
    personal: "个人项目", company: "企业项目 · Hexacode",
    bnh: "居民管理系统，支持本地身份证 OCR、人工核对、角色权限和区域报表。",
    simulator: "GPS 与物联网设备模拟器，用于测试遥测、连接中断和设备恢复。",
  },
  ar: {
    role: "مهندس برمجيات متكامل",
    description: "أطوّر تطبيقات متكاملة ومنصات إنترنت الأشياء وتكاملات الذكاء الاصطناعي.",
    more: "عرض المزيد", otherProjects: "مشاريع أخرى",
    featured: "مشاريع مختارة", featuredIntro: "مشاريع مختارة في تطوير التطبيقات وإنترنت الأشياء والذكاء الاصطناعي.",
    personal: "مشروع شخصي", company: "مشروع شركة · Hexacode",
    bnh: "إدارة السكان مع قراءة الهوية محلياً والمراجعة اليدوية والصلاحيات حسب الدور وتقارير المناطق.",
    simulator: "محاكاة أجهزة GPS وإنترنت الأشياء لاختبار بيانات القياس وانقطاع الاتصال واستعادة الاتصال.",
  },
};

export const getPortfolioCopy = (language) => content[language] ?? content.en;
