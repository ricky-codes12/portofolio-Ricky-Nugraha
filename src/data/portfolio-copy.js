const content = {
  id: {
    augwork: {
      category: "Platform AI workforce · Proyek perusahaan",
      summary: "Berkontribusi pada AI BDR, agen AI untuk riset prospek, sinyal pembelian, dan balasan calon pelanggan.",
      points: [
        "Menambahkan pemeriksaan izin sebelum agen mengirim tawaran jadwal meeting; jika ditolak, balasan diteruskan ke tim sales.",
        "Memperbaiki akurasi catatan riset prospek dan laporan sumber berita.",
        "Membuat aturan lint untuk konvensi pengujian dan merapikan penamaan puluhan test database.",
      ],
    },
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
    augwork: {
      category: "AI workforce platform · Company project",
      summary: "Contributing to AI BDR, an AI agent for prospect research, buying signals, and prospect replies.",
      points: [
        "Added permission checks before the agent emails meeting times; when refused, the reply goes to the sales team.",
        "Improved the accuracy of prospect research notes and news-source reporting.",
        "Built lint rules for test conventions and standardized the naming of dozens of database tests.",
      ],
    },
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
    augwork: {
      category: "AI 劳动力平台 · 企业项目",
      summary: "参与开发 AI BDR：用于潜在客户研究、购买信号和客户回复的 AI 代理。",
      points: [
        "在代理发送会议时间之前增加权限检查；未获许可时，回复会转交销售团队。",
        "提高潜在客户研究备注和新闻来源报告的准确性。",
        "为测试规范编写 lint 规则，并统一数十个数据库测试的命名。",
      ],
    },
    role: "全栈软件工程师",
    description: "我开发全栈应用、物联网平台与 AI 集成。",
    more: "展开更多", otherProjects: "更多项目",
    featured: "精选项目", featuredIntro: "精选全栈、物联网和 AI 开发项目。",
    personal: "个人项目", company: "企业项目 · Hexacode",
    bnh: "居民管理系统，支持本地身份证 OCR、人工核对、角色权限和区域报表。",
    simulator: "GPS 与物联网设备模拟器，用于测试遥测、连接中断和设备恢复。",
  },
  ar: {
    augwork: {
      category: "منصة قوى عاملة بالذكاء الاصطناعي · مشروع شركة",
      summary: "أساهم في تطوير AI BDR، وهو وكيل ذكاء اصطناعي للبحث عن العملاء المحتملين وإشارات الشراء والردود.",
      points: [
        "أضفت فحص الصلاحيات قبل أن يرسل الوكيل مواعيد الاجتماعات، وعند الرفض يُحوَّل الرد إلى فريق المبيعات.",
        "حسّنت دقة ملاحظات البحث عن العملاء وتقارير مصادر الأخبار.",
        "أنشأت قواعد lint لمعايير الاختبار ووحّدت تسمية عشرات اختبارات قواعد البيانات.",
      ],
    },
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
