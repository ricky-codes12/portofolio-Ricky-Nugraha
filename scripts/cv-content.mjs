const contact = [
  ['rickynugraha1215@gmail.com', 'mailto:rickynugraha1215@gmail.com'],
  ['0813 8761 3515', 'https://wa.me/6281387613515'],
  ['portofolio-ricky-nugraha.vercel.app', 'https://portofolio-ricky-nugraha.vercel.app/'],
  ['github.com/ricky-codes12', 'https://github.com/ricky-codes12'],
  ['linkedin.com/in/ricky-nugraha-91929b284', 'https://www.linkedin.com/in/ricky-nugraha-91929b284/'],
];

const technicalSkills = [
  ['Frontend', 'React, Next.js, SvelteKit, Vue, TypeScript, JavaScript, Tailwind CSS'],
  ['Backend', 'Go, Node.js, Laravel, Python, FastAPI, REST API, MQTT'],
  ['Database', 'PostgreSQL, PostGIS, MySQL, SQLite, Supabase'],
];

export const cvContent = {
  id: {
    file: 'CV_Ricky_Nugraha_Indonesia.pdf',
    role: 'Fullstack Developer',
    location: 'Jakarta Selatan, Indonesia',
    contact,
    headings: { summary: 'Profil', experience: 'Pengalaman kerja', projects: 'Proyek unggulan', skills: 'Keahlian', education: 'Pendidikan', training: 'Pelatihan dan sertifikat', languages: 'Bahasa' },
    summary: 'Fullstack developer yang mengembangkan aplikasi web, platform IoT, dan integrasi AI, dari antarmuka dan backend hingga deployment. Saat ini mengerjakan agen AI untuk tim sales di AugWork serta simulator perangkat IoT di Hexacode.',
    jobs: [
      { role: 'Junior Software Engineer AI', company: 'PT Hexacode Teknologi Indonesia', period: 'Jun 2026 - Sekarang', points: [
        'Berkontribusi pada AI BDR AugWork, agen AI untuk tim sales.',
        'Membangun mandiri Hexa.Simulator dan chatbot Hexa Chat Live.',
        'Berkontribusi pada Hexa.Sensor, platform pemantauan IoT.',
        'Mengevaluasi respons LLM lewat eksperimen RAG dan fine-tuning, 500 hingga 100.000 data.',
        'Mengembangkan ekstraksi dan deduplikasi data prospek.',
        'Menyiapkan infrastruktur server berbasis Linux dan Docker.',
      ] },
      { role: 'Fullstack Developer', company: 'PT Resvara Balawan Prakasa (Kontrak)', period: 'Feb 2026 - Jun 2026', points: [
        'Mengembangkan mandiri website dan sistem ERP, dari perancangan hingga deployment.',
        'Membangun antarmuka responsif, mengelola integrasi data, dan memelihara aplikasi internal.',
      ] },
      { role: 'IT Support', company: 'PT Tigris', period: 'Mar 2025 - Jan 2026', points: [
        'Menangani perbaikan komputer, software, dan printer.',
      ] },
      { role: 'Freelance Data Entry', company: 'DPRD Jakarta Selatan', period: 'Jan 2024 - Jun 2024', points: [
        'Mengolah data pemilu dan membuat visualisasi untuk mendukung pelaporan.',
      ] },
    ],
    projects: [
      { name: 'AugWork AI BDR', type: 'Proyek perusahaan', tech: 'TypeScript, Next.js, Vitest, ESLint, GitHub Actions', points: [
        'Menambahkan pemeriksaan izin sebelum agen mengirim tawaran jadwal meeting. Jika ditolak, balasan diteruskan ke tim sales.',
        'Memperbaiki akurasi catatan riset prospek dan laporan sumber berita.',
        'Membuat aturan lint untuk konvensi pengujian dan merapikan penamaan puluhan test database.',
      ] },
      { name: 'Hexa.Simulator', type: 'Proyek perusahaan, dikembangkan mandiri', tech: 'SvelteKit, Go, PostgreSQL, MQTT, Teltonika TCP, HTTP', points: [
        'Menyimulasikan perangkat GPS dan sensor IoT untuk menguji telemetri, koneksi terputus, dan pemulihan perangkat.',
      ] },
      { name: 'Warga BNH', type: 'Proyek pribadi', tech: 'Next.js, PostgreSQL, Tesseract.js, Docker', points: [
        'Membangun aplikasi pendataan warga dengan OCR KTP lokal, pemeriksaan manual, akses berbasis role, TOTP MFA, dan audit log.',
      ] },
      { name: 'Sistem ERP', type: 'Proyek perusahaan, dikembangkan mandiri', tech: 'React, Laravel, MySQL', points: [
        'Membangun aplikasi bisnis internal PT Resvara Balawan Prakasa, dari perancangan hingga deployment.',
      ] },
      { name: 'Hexa.AI', type: 'Proyek perusahaan bersama Bank QNB (v1)', tech: 'SvelteKit, Go, TypeScript, Docker', points: [
        'Berkontribusi pada aplikasi Web AI v1 dan v2, integrasi chatbot, dan pengujian integrasi API.',
      ] },
    ],
    skills: [...technicalSkills,
      ['AI', 'Integrasi LLM, RAG, fine-tuning, AI agent, Claude Code, Codex'],
      ['DevOps dan alat kerja', 'Docker, Linux, Git, GitHub Actions, Vercel, Vitest, ESLint, Linear'],
    ],
    education: [
      ['Universitas Indraprasta PGRI', 'S1 Teknik Informatika, IPK 3,60/4,00', '2020 - 2024'],
      ['SMK Kemala Bhayangkari Delog', 'Teknik Komputer dan Jaringan', '2017 - 2020'],
    ],
    training: [
      ['Menjadi Front-End Web Developer Expert', 'Dicoding', '2026'],
      ['Bootcamp Batch 9: Data Science dan Machine Learning', 'Dicoding', '2025 - 2026'],
      ['Studi Independen MSIB Batch 6: Frontend Web Development', 'MSIB', '2024'],
    ],
    languages: 'Bahasa Indonesia (penutur asli), Bahasa Inggris (dasar)',
  },
  en: {
    file: 'CV_Ricky_Nugraha_English.pdf',
    role: 'Fullstack Developer',
    location: 'South Jakarta, Indonesia',
    contact: contact.map(([label, url]) => [label === '0813 8761 3515' ? '+62 813 8761 3515' : label, url]),
    headings: { summary: 'Profile', experience: 'Work experience', projects: 'Selected projects', skills: 'Skills', education: 'Education', training: 'Training and certificates', languages: 'Languages' },
    summary: 'Fullstack developer building web applications, IoT platforms, and AI integrations, from interface and backend to deployment. Currently working on an AI agent for sales teams at AugWork and an IoT device simulator at Hexacode.',
    jobs: [
      { role: 'Junior Software Engineer AI', company: 'PT Hexacode Teknologi Indonesia', period: 'Jun 2026 - Present', points: [
        'Contribute to AugWork AI BDR, an AI agent for sales teams.',
        'Independently built Hexa.Simulator and the Hexa Chat Live chatbot.',
        'Contributed to Hexa.Sensor, an IoT monitoring platform.',
        'Ran RAG and fine-tuning experiments on 500 to 100,000 records to evaluate LLM responses.',
        'Developed lead data extraction and deduplication.',
        'Set up Linux and Docker server infrastructure.',
      ] },
      { role: 'Fullstack Developer', company: 'PT Resvara Balawan Prakasa (Contract)', period: 'Feb 2026 - Jun 2026', points: [
        'Independently developed a website and ERP system, from planning to deployment.',
        'Built responsive interfaces, managed data integration, and maintained internal applications.',
      ] },
      { role: 'IT Support', company: 'PT Tigris', period: 'Mar 2025 - Jan 2026', points: [
        'Maintained and repaired computers, software, and printers.',
      ] },
      { role: 'Freelance Data Entry', company: 'DPRD Jakarta Selatan', period: 'Jan 2024 - Jun 2024', points: [
        'Processed election data and created visualizations to support reporting.',
      ] },
    ],
    projects: [
      { name: 'AugWork AI BDR', type: 'Company project', tech: 'TypeScript, Next.js, Vitest, ESLint, GitHub Actions', points: [
        'Added permission checks before the agent emails meeting times. When refused, the reply goes to the sales team.',
        'Improved the accuracy of prospect research notes and news-source reporting.',
        'Built lint rules for test conventions and standardized the naming of dozens of database tests.',
      ] },
      { name: 'Hexa.Simulator', type: 'Company project, built independently', tech: 'SvelteKit, Go, PostgreSQL, MQTT, Teltonika TCP, HTTP', points: [
        'Simulates GPS trackers and IoT sensors to test telemetry, connection loss, and device recovery.',
      ] },
      { name: 'Warga BNH', type: 'Personal project', tech: 'Next.js, PostgreSQL, Tesseract.js, Docker', points: [
        'Built a resident management application with local ID-card OCR, manual review, role-based access, TOTP MFA, and audit logs.',
      ] },
      { name: 'ERP system', type: 'Company project, built independently', tech: 'React, Laravel, MySQL', points: [
        'Built an internal business application for PT Resvara Balawan Prakasa, from planning to deployment.',
      ] },
      { name: 'Hexa.AI', type: 'Company project with Bank QNB (v1)', tech: 'SvelteKit, Go, TypeScript, Docker', points: [
        'Contributed to Web AI v1 and v2, chatbot integration, and API integration testing.',
      ] },
    ],
    skills: [...technicalSkills,
      ['AI', 'LLM integration, RAG, fine-tuning, AI agents, Claude Code, Codex'],
      ['DevOps and tools', 'Docker, Linux, Git, GitHub Actions, Vercel, Vitest, ESLint, Linear'],
    ],
    education: [
      ['Universitas Indraprasta PGRI', "Bachelor's, Informatics Engineering, GPA 3.60/4.00", '2020 - 2024'],
      ['SMK Kemala Bhayangkari Delog', 'Computer and Network Engineering', '2017 - 2020'],
    ],
    training: [
      ['Front-End Web Developer Expert', 'Dicoding', '2026'],
      ['Bootcamp Batch 9: Data Science and Machine Learning', 'Dicoding', '2025 - 2026'],
      ['MSIB Batch 6 Independent Study: Frontend Web Development', 'MSIB', '2024'],
    ],
    languages: 'Indonesian (native), English (basic)',
  },
};

const pick = (cv, name) => cv.projects.find((project) => project.name === name);
const aiFirst = (cv) => [cv.skills.find(([name]) => name === 'AI'), ...cv.skills.filter(([name]) => name !== 'AI')];
const { id, en } = cvContent;

// Tailored versions for AI roles. They are written to cv-variants/ and are not published on the site.
export const cvVariants = {
  id: {
    ...id,
    file: 'CV_Ricky_Nugraha_AI_Indonesia.pdf',
    role: 'Software Engineer AI',
    summary: 'Software engineer yang mengembangkan agen AI, chatbot, dan sistem RAG, lengkap dengan backend dan antarmukanya. Saat ini mengerjakan agen AI untuk tim sales di AugWork serta aplikasi AI dan IoT di Hexacode.',
    skills: aiFirst(id),
    projects: [
      pick(id, 'AugWork AI BDR'),
      { name: 'Hexa Chat Live', type: 'Proyek perusahaan, dikembangkan mandiri', tech: 'Svelte, Go, PostgreSQL, REST API', points: ['Membangun chatbot AI dan menghubungkan percakapannya ke layanan Hexa.AI melalui backend.'] },
      { name: 'RAG dan fine-tuning', type: 'Eksperimen perusahaan', tech: 'RAG, fine-tuning, evaluasi LLM', points: ['Mengevaluasi kualitas respons LLM pada data SLIK, dengan dataset 500 hingga 100.000 data.'] },
      pick(id, 'Hexa.AI'),
      pick(id, 'Warga BNH'),
    ],
  },
  en: {
    ...en,
    file: 'CV_Ricky_Nugraha_AI_English.pdf',
    role: 'AI Software Engineer',
    summary: 'Software engineer building AI agents, chatbots, and RAG systems, including their backends and interfaces. Currently working on an AI agent for sales teams at AugWork and on AI and IoT applications at Hexacode.',
    skills: aiFirst(en),
    projects: [
      pick(en, 'AugWork AI BDR'),
      { name: 'Hexa Chat Live', type: 'Company project, built independently', tech: 'Svelte, Go, PostgreSQL, REST API', points: ['Built an AI chatbot and connected its conversations to Hexa.AI services through the backend.'] },
      { name: 'RAG and fine-tuning', type: 'Company experiments', tech: 'RAG, fine-tuning, LLM evaluation', points: ['Evaluated LLM response quality on SLIK credit data with datasets of 500 to 100,000 records.'] },
      pick(en, 'Hexa.AI'),
      pick(en, 'Warga BNH'),
    ],
  },
};
