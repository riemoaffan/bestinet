export type Language = "en" | "ms";

export interface KBEntry {
  keywords: string[];
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: string;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  ms: "Bahasa Melayu",
};

export const UI_TEXT: Record<
  Language,
  {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    escalate: string;
    escalateMsg: string;
    welcome: string;
    poweredBy: string;
    disclaimer: string;
    quickActions: string;
  }
> = {
  en: {
    title: "e-Pekerja AI Assistant",
    subtitle: "Foreign Worker Management System",
    placeholder: "Type your question here...",
    send: "Send",
    escalate: "Speak to Officer",
    escalateMsg:
      "Your request has been escalated to a human officer. A support agent will contact you shortly. Reference number: #ESC-{ref}",
    welcome:
      "Hello! I'm the e-Pekerja AI Assistant. I can help you with information about foreign worker permits, employer registration, compliance requirements, and more. How can I assist you today?",
    poweredBy: "AI-Assisted Informational Chatbot — Proof of Concept",
    disclaimer:
      "This AI assistant provides general information only. It does not make decisions, access personal data, or modify records. For official actions, please contact an e-Pekerja officer.",
    quickActions: "Quick Topics",
  },
  ms: {
    title: "Pembantu AI e-Pekerja",
    subtitle: "Sistem Pengurusan Pekerja Asing",
    placeholder: "Taip soalan anda di sini...",
    send: "Hantar",
    escalate: "Bercakap dengan Pegawai",
    escalateMsg:
      "Permintaan anda telah dimajukan kepada pegawai. Ejen sokongan akan menghubungi anda tidak lama lagi. Nombor rujukan: #ESC-{ref}",
    welcome:
      "Hai! Saya Pembantu AI e-Pekerja. Saya boleh membantu anda dengan maklumat tentang permit pekerja asing, pendaftaran majikan, keperluan pematuhan, dan lain-lain. Bagaimana saya boleh membantu anda hari ini?",
    poweredBy: "Chatbot Maklumat Berbantukan AI — Bukti Konsep",
    disclaimer:
      "Pembantu AI ini memberikan maklumat umum sahaja. Ia tidak membuat keputusan, mengakses data peribadi, atau mengubah rekod. Untuk tindakan rasmi, sila hubungi pegawai e-Pekerja.",
    quickActions: "Topik Pantas",
  },
};

export const QUICK_TOPICS: Record<Language, string[]> = {
  en: [
    "How to apply for a work permit?",
    "Employer registration process",
    "Required documents for foreign workers",
    "How to check application status?",
    "Renewal of work permit",
    "Compliance requirements",
  ],
  ms: [
    "Bagaimana memohon permit kerja?",
    "Proses pendaftaran majikan",
    "Dokumen diperlukan untuk pekerja asing",
    "Bagaimana semak status permohonan?",
    "Pembaharuan permit kerja",
    "Keperluan pematuhan",
  ],
};

export const knowledgeBase: KBEntry[] = [
  {
    keywords: ["apply", "work permit", "permit", "application", "mohon", "permit kerja", "permohonan"],
    category: "Work Permits",
    question: {
      en: "How do I apply for a foreign worker work permit?",
      ms: "Bagaimana saya memohon permit kerja pekerja asing?",
    },
    answer: {
      en: "To apply for a foreign worker work permit through e-Pekerja:\n\n1. **Employer Registration** — The employer must first be registered in e-Pekerja with a valid company profile.\n2. **Submit Application** — Log in to e-Pekerja and navigate to 'New Application'. Fill in the worker details, job information, and upload required documents.\n3. **Required Documents** — Passport copy, medical certificate, employment contract, and employer's business license.\n4. **Payment** — Pay the applicable processing fees through the e-Pekerja payment gateway.\n5. **Review** — The application will be reviewed by the relevant authority. You can track status in the 'My Applications' section.\n\nProcessing typically takes 5-14 working days depending on the source country.",
      ms: "Untuk memohon permit kerja pekerja asing melalui e-Pekerja:\n\n1. **Pendaftaran Majikan** — Majikan mesti terlebih dahulu berdaftar dalam e-Pekerja dengan profil syarikat yang sah.\n2. **Hantar Permohonan** — Log masuk ke e-Pekerja dan navigasi ke 'Permohonan Baru'. Isi butiran pekerja, maklumat pekerjaan, dan muat naik dokumen yang diperlukan.\n3. **Dokumen Diperlukan** — Salinan pasport, sijil perubatan, kontrak pekerjaan, dan lesen perniagaan majikan.\n4. **Pembayaran** — Bayar yuran pemprosesan melalui gerbang pembayaran e-Pekerja.\n5. **Semakan** — Permohonan akan disemak oleh pihak berkuasa. Anda boleh semak status di bahagian 'Permohonan Saya'.\n\nPemprosesan biasanya mengambil 5-14 hari bekerja bergantung kepada negara sumber.",
    },
  },
  {
    keywords: ["employer", "register", "registration", "company", "majikan", "daftar", "pendaftaran", "syarikat"],
    category: "Employer Registration",
    question: {
      en: "How does an employer register on e-Pekerja?",
      ms: "Bagaimana majikan mendaftar di e-Pekerja?",
    },
    answer: {
      en: "Employer registration on e-Pekerja involves the following steps:\n\n1. **Visit the e-Pekerja Portal** — Access the official e-Pekerja website and select 'Employer Registration'.\n2. **Company Information** — Provide your company registration number (SSM), business license details, and company address.\n3. **Authorized Representative** — Designate an authorized person with their IC/passport details and contact information.\n4. **Document Upload** — Upload SSM certificate, business license, and authorized representative's identification.\n5. **Verification** — Your registration will be verified by the relevant authority within 3-5 working days.\n6. **Account Activation** — Upon approval, you will receive login credentials via email.\n\nEnsure all documents are valid and not expired before submission.",
      ms: "Pendaftaran majikan di e-Pekerja melibatkan langkah-langkah berikut:\n\n1. **Lawati Portal e-Pekerja** — Akses laman web rasmi e-Pekerja dan pilih 'Pendaftaran Majikan'.\n2. **Maklumat Syarikat** — Berikan nombor pendaftaran syarikat (SSM), butiran lesen perniagaan, dan alamat syarikat.\n3. **Wakil Sah** — Lantik seorang yang diberi kuasa dengan butiran IC/pasport dan maklumat hubungan.\n4. **Muat Naik Dokumen** — Muat naik sijil SSM, lesen perniagaan, dan pengenalan wakil sah.\n5. **Pengesahan** — Pendaftaran anda akan disahkan oleh pihak berkuasa dalam 3-5 hari bekerja.\n6. **Pengaktifan Akaun** — Selepas kelulusan, anda akan menerima kelayakan log masuk melalui emel.\n\nPastikan semua dokumen sah dan tidak tamat tempoh sebelum penghantaran.",
    },
  },
  {
    keywords: ["document", "required", "documents", "what do i need", "dokumen", "diperlukan", "apa yang diperlukan"],
    category: "Required Documents",
    question: {
      en: "What documents are required for foreign worker applications?",
      ms: "Apakah dokumen yang diperlukan untuk permohonan pekerja asing?",
    },
    answer: {
      en: "The following documents are typically required for foreign worker applications:\n\n**Worker Documents:**\n- Valid passport (minimum 18 months validity)\n- Recent passport-sized photograph\n- Medical examination certificate (FOMEMA)\n- Security screening clearance\n\n**Employer Documents:**\n- Valid SSM registration\n- Business license\n- Approved quota from relevant ministry\n- Employment contract (signed by both parties)\n\n**Additional (if applicable):**\n- Skills certification for specialized roles\n- Educational certificates (translated if necessary)\n- Previous work permit (for renewals)\n\nAll documents must be clear, legible, and in the approved format. Translated documents must be certified.",
      ms: "Dokumen-dokumen berikut biasanya diperlukan untuk permohonan pekerja asing:\n\n**Dokumen Pekerja:**\n- Pasport sah (minimum 18 bulan sah laku)\n- Gambar bersaiz pasport terkini\n- Sijil pemeriksaan perubatan (FOMEMA)\n- Pelepasan saringan keselamatan\n\n**Dokumen Majikan:**\n- Pendaftaran SSM yang sah\n- Lesen perniagaan\n- Kuota yang diluluskan dari kementerian berkaitan\n- Kontrak pekerjaan (ditandatangani oleh kedua-dua pihak)\n\n**Tambahan (jika berkenaan):**\n- Sijil kemahiran untuk jawatan khusus\n- Sijil pendidikan (diterjemah jika perlu)\n- Permit kerja terdahulu (untuk pembaharuan)\n\nSemua dokumen mestilah jelas, boleh dibaca, dan dalam format yang diluluskan.",
    },
  },
  {
    keywords: ["status", "check", "track", "application status", "semak", "semakan", "cek"],
    category: "Application Status",
    question: {
      en: "How can I check my application status?",
      ms: "Bagaimana saya boleh semak status permohonan saya?",
    },
    answer: {
      en: "You can check your application status through e-Pekerja in several ways:\n\n1. **e-Pekerja Portal** — Log in to your account and go to 'My Applications' or 'Application Tracking'. Your current status will be displayed for each submission.\n\n2. **Status Types:**\n   - *Submitted* — Application received and pending review\n   - *Under Review* — Being processed by the relevant authority\n   - *Additional Info Required* — You need to provide more documents\n   - *Approved* — Application has been approved\n   - *Rejected* — Application was not approved (reason provided)\n\n3. **Notifications** — You will receive email/SMS notifications for status changes.\n\nIf your application has been pending for more than the standard processing time, you may contact e-Pekerja support for assistance.",
      ms: "Anda boleh semak status permohonan melalui e-Pekerja dengan beberapa cara:\n\n1. **Portal e-Pekerja** — Log masuk ke akaun anda dan pergi ke 'Permohonan Saya' atau 'Pengesanan Permohonan'. Status semasa akan dipaparkan untuk setiap penghantaran.\n\n2. **Jenis Status:**\n   - *Dihantar* — Permohonan diterima dan menunggu semakan\n   - *Dalam Semakan* — Sedang diproses oleh pihak berkuasa\n   - *Maklumat Tambahan Diperlukan* — Anda perlu berikan lebih dokumen\n   - *Diluluskan* — Permohonan telah diluluskan\n   - *Ditolak* — Permohonan tidak diluluskan (sebab diberikan)\n\n3. **Notifikasi** — Anda akan menerima notifikasi emel/SMS untuk perubahan status.\n\nJika permohonan anda telah menunggu melebihi masa pemprosesan standard, anda boleh hubungi sokongan e-Pekerja.",
    },
  },
  {
    keywords: ["renew", "renewal", "extend", "extension", "pembaharuan", "lanjut"],
    category: "Permit Renewal",
    question: {
      en: "How do I renew a foreign worker's work permit?",
      ms: "Bagaimana saya membaharui permit kerja pekerja asing?",
    },
    answer: {
      en: "To renew a work permit through e-Pekerja:\n\n1. **Timing** — Submit renewal applications at least 3 months before the current permit expires.\n2. **Eligibility** — Ensure the worker's passport is valid for at least 18 months and the medical examination (FOMEMA) is up to date.\n3. **Process:**\n   - Log in to e-Pekerja\n   - Navigate to 'Permit Renewal'\n   - Select the worker and verify pre-filled details\n   - Upload updated documents (medical certificate, new passport pages if renewed)\n   - Pay renewal fees\n4. **Review** — Renewals are typically processed within 5-10 working days.\n\n**Important:** Late renewals may incur penalties and the worker may not be allowed to continue working until the renewal is processed.",
      ms: "Untuk membaharui permit kerja melalui e-Pekerja:\n\n1. **Masa** — Hantar permohonan pembaharuan sekurang-kurangnya 3 bulan sebelum permit semasa tamat.\n2. **Kelayakan** — Pastikan pasport pekerja sah sekurang-kurangnya 18 bulan dan pemeriksaan perubatan (FOMEMA) terkini.\n3. **Proses:**\n   - Log masuk ke e-Pekerja\n   - Navigasi ke 'Pembaharuan Permit'\n   - Pilih pekerja dan sahkan butiran pra-isi\n   - Muat naik dokumen terkini (sijil perubatan, muka surat pasport baru jika diperbaharui)\n   - Bayar yuran pembaharuan\n4. **Semakan** — Pembaharuan biasanya diproses dalam 5-10 hari bekerja.\n\n**Penting:** Pembaharuan lewat mungkin dikenakan penalti dan pekerja mungkin tidak dibenarkan bekerja sehingga pembaharuan diproses.",
    },
  },
  {
    keywords: ["compliance", "rules", "regulation", "penalty", "fine", "pematuhan", "peraturan", "denda"],
    category: "Compliance",
    question: {
      en: "What are the compliance requirements for employers?",
      ms: "Apakah keperluan pematuhan untuk majikan?",
    },
    answer: {
      en: "Employers hiring foreign workers must comply with the following:\n\n**Key Requirements:**\n- Maintain valid work permits for all foreign workers\n- Ensure workers undergo mandatory medical examinations (FOMEMA)\n- Provide employment contracts that meet minimum standards\n- Pay levies and fees on time\n- Report worker arrivals, departures, and terminations through e-Pekerja\n- Provide adequate accommodation meeting prescribed standards\n\n**Prohibited Practices:**\n- Hiring workers without valid permits\n- Withholding worker passports or documents\n- Paying below minimum wage\n- Employing workers in sectors not approved in their permit\n\n**Penalties:**\nNon-compliance may result in fines, blacklisting from hiring foreign workers, or legal action. Employers are encouraged to use e-Pekerja compliance tools to monitor their status.\n\nFor specific compliance queries, please speak to an officer.",
      ms: "Majikan yang menggaji pekerja asing mesti mematuhi perkara berikut:\n\n**Keperluan Utama:**\n- Mengekalkan permit kerja yang sah untuk semua pekerja asing\n- Memastikan pekerja menjalani pemeriksaan perubatan wajib (FOMEMA)\n- Menyediakan kontrak pekerjaan yang memenuhi standard minimum\n- Membayar levi dan yuran tepat pada masanya\n- Melaporkan kedatangan, pelepasan, dan penamatan pekerja melalui e-Pekerja\n- Menyediakan penginapan yang mencukupi mengikut standard yang ditetapkan\n\n**Amalan Dilarang:**\n- Menggaji pekerja tanpa permit yang sah\n- Menahan pasport atau dokumen pekerja\n- Membayar di bawah gaji minimum\n- Menggaji pekerja dalam sektor yang tidak diluluskan dalam permit\n\n**Penalti:**\nKetidakpatuhan boleh mengakibatkan denda, senarai hitam daripada menggaji pekerja asing, atau tindakan undang-undang.",
    },
  },
  {
    keywords: ["fee", "cost", "price", "payment", "levy", "yuran", "kos", "bayaran", "levi"],
    category: "Fees & Payment",
    question: {
      en: "What are the fees for e-Pekerja services?",
      ms: "Apakah yuran untuk perkhidmatan e-Pekerja?",
    },
    answer: {
      en: "e-Pekerja fees vary depending on the service type and source country:\n\n**Common Fee Categories:**\n- **Processing Fee** — Charged per application for new permits and renewals\n- **Worker Levy** — Annual levy based on sector and worker category\n- **Medical Examination** — FOMEMA examination fees\n- **Security Bond** — Refundable deposit required for each worker\n- **Visa & Immigration** — Visa processing and immigration clearance fees\n\nFees are payable through the e-Pekerja payment gateway using online banking, credit/debit cards, or approved payment methods.\n\nFor the latest fee schedule, please refer to the e-Pekerja portal or contact a support officer for your specific case.",
      ms: "Yuran e-Pekerja berbeza bergantung kepada jenis perkhidmatan dan negara sumber:\n\n**Kategori Yuran Utama:**\n- **Yuran Pemprosesan** — Dicaj setiap permohonan untuk permit baru dan pembaharuan\n- **Levi Pekerja** — Levi tahunan berdasarkan sektor dan kategori pekerja\n- **Pemeriksaan Perubatan** — Yuran pemeriksaan FOMEMA\n- **Bon Jaminan** — Deposit boleh dikembalikan untuk setiap pekerja\n- **Visa & Imigresen** — Yuran pemprosesan visa dan pelepasan imigresen\n\nYuran boleh dibayar melalui gerbang pembayaran e-Pekerja menggunakan perbankan dalam talian, kad kredit/debit, atau kaedah pembayaran yang diluluskan.",
    },
  },
  {
    keywords: ["contact", "support", "help", "phone", "email", "hubungi", "sokongan", "bantuan", "telefon"],
    category: "Contact & Support",
    question: {
      en: "How can I contact e-Pekerja support?",
      ms: "Bagaimana saya boleh menghubungi sokongan e-Pekerja?",
    },
    answer: {
      en: "You can reach e-Pekerja support through the following channels:\n\n- **Help Desk:** Available during business hours (Mon-Fri, 9:00 AM - 5:00 PM)\n- **Email:** Support inquiries can be submitted through the e-Pekerja portal contact form\n- **Walk-in:** Visit the nearest e-Pekerja service center with your reference documents\n- **This AI Assistant:** Available 24/7 for general information and FAQs\n\nFor urgent matters or case-specific queries, please use the 'Speak to Officer' button to escalate to a human agent.\n\nPlease have your application reference number ready when contacting support.",
      ms: "Anda boleh menghubungi sokongan e-Pekerja melalui saluran berikut:\n\n- **Meja Bantuan:** Tersedia pada waktu perniagaan (Isn-Jum, 9:00 PG - 5:00 PTG)\n- **Emel:** Pertanyaan sokongan boleh dihantar melalui borang hubungan portal e-Pekerja\n- **Walk-in:** Lawati pusat perkhidmatan e-Pekerja terdekat dengan dokumen rujukan anda\n- **Pembantu AI ini:** Tersedia 24/7 untuk maklumat umum dan soalan lazim\n\nUntuk perkara mendesak, sila gunakan butang 'Bercakap dengan Pegawai'.",
    },
  },
];

const NO_MATCH_RESPONSE: Record<Language, string> = {
  en: "I'm sorry, I don't have specific information on that topic. Here's what I can help with:\n\n- Work permit applications and renewals\n- Employer registration\n- Required documents\n- Application status tracking\n- Compliance requirements\n- Fees and payments\n- Contact and support information\n\nYou can also click **'Speak to Officer'** to be connected with a human agent for more specific assistance.",
  ms: "Maaf, saya tidak mempunyai maklumat khusus mengenai topik tersebut. Berikut adalah perkara yang saya boleh bantu:\n\n- Permohonan dan pembaharuan permit kerja\n- Pendaftaran majikan\n- Dokumen yang diperlukan\n- Pengesanan status permohonan\n- Keperluan pematuhan\n- Yuran dan pembayaran\n- Maklumat hubungan dan sokongan\n\nAnda juga boleh klik **'Bercakap dengan Pegawai'** untuk dihubungkan dengan ejen manusia.",
};

export function findAnswer(query: string, lang: Language): string {
  const normalised = query.toLowerCase().trim();

  let bestMatch: KBEntry | null = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalised.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.answer[lang];
  }

  return NO_MATCH_RESPONSE[lang];
}
