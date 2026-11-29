/* ═══════════════════════════════════════════════════════════
   DudungToa SmartCV — script.js
   Full application logic: data management, CV preview, AI tools,
   analytics, localStorage, export, and i18n language system.
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════════
   0. LANGUAGE STATE & TRANSLATIONS
════════════════════════════════════════════ */
const LS_LANG_KEY = 'dudungtoa_lang_v1';

const DEFAULT_LANG_STATE = {
  ui:     'en',   // UI & KangToa Greetings
  cv:     'en',   // CV section headers & AI output
  export: 'follow-cv' // export rule
};

let langState = JSON.parse(JSON.stringify(DEFAULT_LANG_STATE));

function saveLangState() {
  try { localStorage.setItem(LS_LANG_KEY, JSON.stringify(langState)); } catch {}
}
function loadLangState() {
  try {
    const raw = localStorage.getItem(LS_LANG_KEY);
    if (raw) langState = Object.assign(JSON.parse(JSON.stringify(DEFAULT_LANG_STATE)), JSON.parse(raw));
  } catch {}
}

/* ── Resolve effective export language ── */
function resolveExportLang() {
  if (langState.export === 'follow-cv')  return langState.cv;
  if (langState.export === 'follow-ui')  return langState.ui;
  return langState.export; // 'en', 'id', or 'su'
}

/* ══════════════════════════════════════════
   TRANSLATION TABLES
   Keys used by data-i18n attributes and
   programmatic calls (toasts, CV sections).
══════════════════════════════════════════ */
const T = {
  en: {
    /* Header */
    urlLabel: 'Your CV Link:',
    copyLink: 'Copy Link',
    langBtn: 'Language',
    publicPreview: 'Public Preview',
    loadSample: 'Load Sample',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    /* Tabs */
    tabInfo: 'Info',
    tabAI: 'AI Tools',
    tabInsights: 'Insights',
    /* Editor sections */
    secPersonal: 'Personal Info & Subdomain',
    secSummary: 'Professional Summary',
    secEducation: 'Education',
    secSkills: 'Skills',
    secProjects: 'Projects / Daily Activities',
    secOrganizations: 'Organizations / Volunteering',
    secAchievements: 'Achievements / Certifications',
    /* Labels */
    lblName: 'Full Name',
    lblHandle: 'Subdomain Handle',
    lblHandleNote: '(no spaces)',
    lblTitle: 'Job Title / Target Role',
    lblEmail: 'Email',
    lblPhone: 'Phone',
    lblLocation: 'Location',
    lblLinkedin: 'LinkedIn / Portfolio URL',
    lblHardSkills: 'Hard Skills',
    lblSoftSkills: 'Soft Skills',
    lblCommaSep: '(comma-separated)',
    /* Placeholders */
    phName: 'e.g., Budi Santoso',
    phTitle: 'e.g., Data Analyst',
    phLocation: 'Jakarta, Indonesia',
    phSummary: 'Write 2–3 sentences about your background, interests, and what you bring to the table...',
    phHardSkills: 'Microsoft Excel, Python basics, Canva, ...',
    phSoftSkills: 'Communication, Teamwork, Problem Solving, ...',
    phExtractor: "e.g. 'I helped manage cash flow for my family's small shop every weekend. I organized the class study group...'",
    /* Tips */
    tipSummary: 'Tip: Focus on what you\'re eager to learn and your strongest trait.',
    /* Toggle */
    toggleShow: 'Show',
    toggleHide: 'Hide',
    /* Add buttons */
    btnAddEducation: '+ Add Education',
    btnAddProject: '+ Add Project / Activity',
    btnAddOrg: '+ Add Organization / Role',
    btnAddAchievement: '+ Add Achievement / Cert',
    /* AI tools */
    aiExtractorTitle: 'AI Potential Extractor',
    aiExtractorDesc: 'Describe your daily activities, school tasks, or hobbies in casual language. The AI will transform them into professional CV bullet points.',
    btnExtract: '✦ Extract CV Bullet Points',
    aiExtractedLabel: 'Extracted Bullet Points',
    aiTailoringTitle: 'AI Tailoring Agent',
    aiTailoringDesc: 'Select a goal and let the AI automatically optimize which CV sections to show or hide.',
    modeGeneral: 'General',
    modeJob: 'Job Application',
    modeScholarship: 'Scholarship',
    btnRunAI: '▶ Run AI Recommendation',
    aiRecommLabel: 'AI Recommendation',
    /* Insights */
    insightsScoreTitle: 'CV Completeness Score',
    insightsChartTitle: 'Skills & Section Balance',
    insightsExportTitle: 'Export CV',
    btnDownloadPDF: 'Download PDF',
    btnDownloadJPG: 'Download JPG',
    exportNote: 'Exports only the visible A4 CV preview — no UI chrome.',
    /* Preview */
    previewLabel: 'Live CV Preview (A4)',
    /* Export overlay */
    exportGenerating: 'Generating your CV...',
    exportWait: 'Please wait a moment.',
    /* Language modal */
    langModalTitle: 'Language & KangToa Persona Settings',
    langCtrlUI: 'UI & KangToa Greetings Language',
    langCtrlUINote: 'Controls tabs, buttons, labels & KangToa tips.',
    langCtrlCV: 'AI Extract & CV Section Headers Language',
    langCtrlCVNote: 'Controls CV section titles, AI bullet points & tailoring explanations.',
    langCtrlExport: 'PDF / JPG Export Language Rule',
    langCtrlExportNote: 'Ensures exported files use the correct language.',
    langPresetsTitle: 'One-Click Quick Presets',
    langSavedNote: 'Settings saved automatically.',
    langApplyBtn: 'Apply & Close',
    exportRuleFollowCV: 'Follow CV Draft Language',
    exportRuleFollowUI: 'Follow Active UI Language',
    exportRuleLockEN: 'Lock to English',
    exportRuleLockID: 'Lock to Bahasa Indonesia',
    exportRuleLockSU: 'Lock to Basa Sunda',
    /* CV section headers (CV preview) */
    cvSecSummary: 'Professional Summary',
    cvSecEducation: 'Education',
    cvSecSkills: 'Skills',
    cvSecProjects: 'Projects & Activities',
    cvSecOrganizations: 'Organizations & Volunteering',
    cvSecAchievements: 'Achievements & Certifications',
    cvHardSkills: 'Hard Skills',
    cvSoftSkills: 'Soft Skills',
    /* Score labels */
    scoreOutstanding: 'Outstanding CV! 🎉',
    scoreGreat: 'Looking Great!',
    scoreGood: 'Good Progress',
    scoreStarted: 'Getting Started',
    scoreBeginning: 'Just Beginning',
    scoreHintReady: 'Your CV is comprehensive and ready to send.',
    scoreHintDetails: 'Add a few more details to make it shine.',
    scoreHintSkills: 'Keep filling in skills and projects.',
    scoreHintInfo: 'Fill in your personal info and education.',
    scoreHintBegin: 'Fill in your personal info to get started.',
    /* Toast messages */
    toastCopied: '✓ CV link copied to clipboard!',
    toastCopiedFallback: '✓ CV link copied!',
    toastPreviewOn: '👁 Public preview mode ON',
    toastEditorOn: '✏️ Editor mode ON',
    toastSampleConfirm: 'Load sample fresh graduate data? This will overwrite your current data.',
    toastSampleLoaded: '✓ Sample data loaded!',
    toastExported: '✓ CV data exported!',
    toastImported: '✓ CV data imported successfully!',
    toastImportError: '✗ Invalid JSON file. Please try again.',
    toastExtractEmpty: '✗ Please describe your activities first.',
    toastExtractShort: '✗ Please write at least one activity.',
    toastExtractDone: '✦ {n} bullet point(s) extracted!',
    toastBulletAdded: '✓ Bullet added to Projects section!',
    toastAIApplied: '▶ AI Recommendation applied!',
    toastPDFDone: '✓ PDF downloaded successfully!',
    toastPDFFail: '✗ PDF export failed. Please try again.',
    toastJPGDone: '✓ JPG downloaded successfully!',
    toastJPGFail: '✗ JPG export failed. Please try again.',
    toastLangApplied: '✓ Language settings applied!',
    /* AI bullet add button */
    btnAddBullet: '+ Add',
    btnBulletAdded: '✓ Added',
    /* AI extracted project title */
    aiProjectTitle: 'AI Extracted Activities',
    /* Chart dataset label */
    chartLabel: 'CV Completeness (%)',
    /* Fill bar score keys */
    scoreKeyInfo: 'Info',
    scoreKeySummary: 'Summary',
    scoreKeyEducation: 'Education',
    scoreKeySkills: 'Skills',
    scoreKeyProjects: 'Projects',
    scoreKeyOrgs: 'Orgs',
    scoreKeyAchievements: 'Achievements',
    /* CV footer */
    cvFooter: 'Generated with DudungToa SmartCV · KangToaProject.cloud',
    /* KangToa greeting */
    kangToaGreeting: '✨ Hi! KangToa is here to help you build a standout CV. Let\'s go!'
  },

  id: {
    urlLabel: 'Link CV Kamu:',
    copyLink: 'Salin Link',
    langBtn: 'Bahasa',
    publicPreview: 'Pratinjau Publik',
    loadSample: 'Muat Contoh',
    exportJson: 'Ekspor JSON',
    importJson: 'Impor JSON',
    tabInfo: 'Info',
    tabAI: 'Alat AI',
    tabInsights: 'Analitik',
    secPersonal: 'Info Pribadi & Subdomain',
    secSummary: 'Ringkasan Profesional',
    secEducation: 'Pendidikan',
    secSkills: 'Keahlian',
    secProjects: 'Proyek / Aktivitas Harian',
    secOrganizations: 'Organisasi / Kesukarelaan',
    secAchievements: 'Prestasi / Sertifikasi',
    lblName: 'Nama Lengkap',
    lblHandle: 'Nama Subdomain',
    lblHandleNote: '(tanpa spasi)',
    lblTitle: 'Jabatan / Posisi yang Dituju',
    lblEmail: 'Email',
    lblPhone: 'Telepon',
    lblLocation: 'Lokasi',
    lblLinkedin: 'LinkedIn / URL Portofolio',
    lblHardSkills: 'Hard Skill',
    lblSoftSkills: 'Soft Skill',
    lblCommaSep: '(pisahkan dengan koma)',
    phName: 'cth. Budi Santoso',
    phTitle: 'cth. Analis Data',
    phLocation: 'Jakarta, Indonesia',
    phSummary: 'Tuliskan 2–3 kalimat tentang latar belakang, minat, dan nilai yang kamu bawa...',
    phHardSkills: 'Microsoft Excel, Canva, Python dasar, ...',
    phSoftSkills: 'Komunikasi, Kerja Tim, Problem Solving, ...',
    phExtractor: 'cth. \'Saya membantu mengelola arus kas toko keluarga setiap akhir pekan. Saya mengatur kelompok belajar kelas...\'',
    tipSummary: 'Tips: Fokus pada apa yang ingin kamu pelajari dan kekuatan utamamu.',
    toggleShow: 'Tampil',
    toggleHide: 'Sembunyikan',
    btnAddEducation: '+ Tambah Pendidikan',
    btnAddProject: '+ Tambah Proyek / Aktivitas',
    btnAddOrg: '+ Tambah Organisasi / Peran',
    btnAddAchievement: '+ Tambah Prestasi / Sertifikat',
    aiExtractorTitle: 'AI Ekstraktor Potensi',
    aiExtractorDesc: 'Deskripsikan aktivitas harian, tugas sekolah, atau hobimu dalam bahasa santai. AI akan mengubahnya menjadi poin CV profesional.',
    btnExtract: '✦ Ekstrak Poin CV',
    aiExtractedLabel: 'Poin CV yang Diekstrak',
    aiTailoringTitle: 'Agen Penyesuaian AI',
    aiTailoringDesc: 'Pilih tujuan dan biarkan AI secara otomatis mengoptimalkan bagian CV yang ditampilkan.',
    modeGeneral: 'Umum',
    modeJob: 'Lamaran Kerja',
    modeScholarship: 'Beasiswa',
    btnRunAI: '▶ Jalankan Rekomendasi AI',
    aiRecommLabel: 'Rekomendasi AI',
    insightsScoreTitle: 'Skor Kelengkapan CV',
    insightsChartTitle: 'Keseimbangan Keahlian & Bagian',
    insightsExportTitle: 'Ekspor CV',
    btnDownloadPDF: 'Unduh PDF',
    btnDownloadJPG: 'Unduh JPG',
    exportNote: 'Ekspor hanya tampilan A4 CV yang terlihat — tanpa tampilan UI.',
    previewLabel: 'Pratinjau CV Langsung (A4)',
    exportGenerating: 'Membuat CV kamu...',
    exportWait: 'Mohon tunggu sebentar.',
    langModalTitle: 'Pengaturan Bahasa & Persona KangToa',
    langCtrlUI: 'Bahasa UI & Sapaan KangToa',
    langCtrlUINote: 'Mengatur tab, tombol, label & tips KangToa.',
    langCtrlCV: 'Bahasa AI & Judul Bagian CV',
    langCtrlCVNote: 'Mengatur judul bagian CV, poin AI & penjelasan penyesuaian.',
    langCtrlExport: 'Aturan Bahasa Ekspor PDF / JPG',
    langCtrlExportNote: 'Memastikan file yang diekspor menggunakan bahasa yang benar.',
    langPresetsTitle: 'Preset Satu Klik',
    langSavedNote: 'Pengaturan tersimpan otomatis.',
    langApplyBtn: 'Terapkan & Tutup',
    exportRuleFollowCV: 'Ikuti Bahasa Draf CV',
    exportRuleFollowUI: 'Ikuti Bahasa UI Aktif',
    exportRuleLockEN: 'Kunci ke Bahasa Inggris',
    exportRuleLockID: 'Kunci ke Bahasa Indonesia',
    exportRuleLockSU: 'Kunci ke Basa Sunda',
    cvSecSummary: 'Ringkasan Profesional',
    cvSecEducation: 'Pendidikan',
    cvSecSkills: 'Keahlian',
    cvSecProjects: 'Proyek & Aktivitas',
    cvSecOrganizations: 'Organisasi & Kesukarelaan',
    cvSecAchievements: 'Prestasi & Sertifikasi',
    cvHardSkills: 'Hard Skill',
    cvSoftSkills: 'Soft Skill',
    scoreOutstanding: 'CV Luar Biasa! 🎉',
    scoreGreat: 'Sudah Bagus!',
    scoreGood: 'Progres Baik',
    scoreStarted: 'Mulai Berjalan',
    scoreBeginning: 'Baru Dimulai',
    scoreHintReady: 'CV kamu sudah lengkap dan siap dikirim.',
    scoreHintDetails: 'Tambah beberapa detail lagi agar lebih sempurna.',
    scoreHintSkills: 'Terus isi keahlian dan proyek.',
    scoreHintInfo: 'Isi info pribadi dan pendidikanmu.',
    scoreHintBegin: 'Isi info pribadimu untuk memulai.',
    toastCopied: '✓ Link CV berhasil disalin!',
    toastCopiedFallback: '✓ Link CV disalin!',
    toastPreviewOn: '👁 Mode pratinjau publik AKTIF',
    toastEditorOn: '✏️ Mode editor AKTIF',
    toastSampleConfirm: 'Muat data contoh fresh graduate? Ini akan menimpa data kamu saat ini.',
    toastSampleLoaded: '✓ Data contoh dimuat!',
    toastExported: '✓ Data CV berhasil diekspor!',
    toastImported: '✓ Data CV berhasil diimpor!',
    toastImportError: '✗ File JSON tidak valid. Coba lagi.',
    toastExtractEmpty: '✗ Silakan deskripsikan aktivitasmu terlebih dahulu.',
    toastExtractShort: '✗ Tulis setidaknya satu aktivitas.',
    toastExtractDone: '✦ {n} poin berhasil diekstrak!',
    toastBulletAdded: '✓ Poin ditambahkan ke bagian Proyek!',
    toastAIApplied: '▶ Rekomendasi AI diterapkan!',
    toastPDFDone: '✓ PDF berhasil diunduh!',
    toastPDFFail: '✗ Ekspor PDF gagal. Coba lagi.',
    toastJPGDone: '✓ JPG berhasil diunduh!',
    toastJPGFail: '✗ Ekspor JPG gagal. Coba lagi.',
    toastLangApplied: '✓ Pengaturan bahasa diterapkan!',
    btnAddBullet: '+ Tambah',
    btnBulletAdded: '✓ Ditambahkan',
    aiProjectTitle: 'Aktivitas Hasil Ekstrak AI',
    chartLabel: 'Kelengkapan CV (%)',
    scoreKeyInfo: 'Info',
    scoreKeySummary: 'Ringkasan',
    scoreKeyEducation: 'Pendidikan',
    scoreKeySkills: 'Keahlian',
    scoreKeyProjects: 'Proyek',
    scoreKeyOrgs: 'Organisasi',
    scoreKeyAchievements: 'Prestasi',
    cvFooter: 'Dibuat dengan DudungToa SmartCV · KangToaProject.cloud',
    kangToaGreeting: '✨ Halo! KangToa siap bantu kamu buat CV yang keren. Yuk mulai!'
  },

  su: {
    urlLabel: 'Link CV Anjeun:',
    copyLink: 'Salin Link',
    langBtn: 'Basa',
    publicPreview: 'Prétinjau Umum',
    loadSample: 'Muat Conto',
    exportJson: 'Ekspor JSON',
    importJson: 'Impor JSON',
    tabInfo: 'Info',
    tabAI: 'Alat AI',
    tabInsights: 'Analitik',
    secPersonal: 'Info Pribadi & Subdomain',
    secSummary: 'Ringkesan Profésional',
    secEducation: 'Atikan',
    secSkills: 'Kamampuan',
    secProjects: 'Proyék / Kagiatan Sapopoe',
    secOrganizations: 'Organisasi / Sukarelawan',
    secAchievements: 'Prestasi / Sértifikasi',
    lblName: 'Ngaran Lengkep',
    lblHandle: 'Ngaran Subdomain',
    lblHandleNote: '(teu make spasi)',
    lblTitle: 'Jabatan / Posisi Nu Dituju',
    lblEmail: 'Email',
    lblPhone: 'Telepon',
    lblLocation: 'Lokasi',
    lblLinkedin: 'LinkedIn / URL Portofolio',
    lblHardSkills: 'Hard Skill',
    lblSoftSkills: 'Soft Skill',
    lblCommaSep: '(pisahkeun ku koma)',
    phName: 'cth. Asep Surasep',
    phTitle: 'cth. Analis Data',
    phLocation: 'Bandung, Jawa Barat',
    phSummary: 'Tulis 2–3 kalimah ngeunaan kasang tukang, minat, jeung naon nu bisa anjeun tawarkeun...',
    phHardSkills: 'Microsoft Excel, Canva, Python dasar, ...',
    phSoftSkills: 'Komunikasi, Gawé Bareng, Ngaréngsékeun Masalah, ...',
    phExtractor: 'cth. \'Sim kuring ngabantosan ngatur arus kas toko kulawarga unggal minggu. Sim kuring ngatur kelompok diajar kelas...\'',
    tipSummary: 'Tip: Fokuskeun kana naon nu hayang dipelajar jeung kakuatan utama anjeun. Ulah hariwang, KangToa mantuan! 😄',
    toggleShow: 'Tampil',
    toggleHide: 'Sumputkeun',
    btnAddEducation: '+ Tambah Atikan',
    btnAddProject: '+ Tambah Proyék / Kagiatan',
    btnAddOrg: '+ Tambah Organisasi / Peran',
    btnAddAchievement: '+ Tambah Prestasi / Sértifikat',
    aiExtractorTitle: 'AI Ékstraktor Poténsi',
    aiExtractorDesc: 'Caritakeun kagiatan sapopoe, tugas sakola, atawa hobi anjeun ku basa biasa. KangToa-AI bakal ngédit jadi poin CV anu profésional, hehehe!',
    btnExtract: '✦ Ékstrak Poin CV',
    aiExtractedLabel: 'Poin CV Hasil Ékstrak',
    aiTailoringTitle: 'Agén Panyaluyuan AI',
    aiTailoringDesc: 'Pilih tujuan anjeun, tuluy KangToa-AI otomatis ngoptimalkeun bagian CV nu kudu ditampilkeun. Henteu ribet!',
    modeGeneral: 'Umum',
    modeJob: 'Lamaran Kerja',
    modeScholarship: 'Beasiswa',
    btnRunAI: '▶ Jalankeun Rekomendasi AI',
    aiRecommLabel: 'Rekomendasi KangToa-AI',
    insightsScoreTitle: 'Skor Kalengkepan CV',
    insightsChartTitle: 'Kasaimbangan Kamampuan & Bagian',
    insightsExportTitle: 'Ekspor CV',
    btnDownloadPDF: 'Unduh PDF',
    btnDownloadJPG: 'Unduh JPG',
    exportNote: 'Ngan ngekspor tampilan A4 CV anu katingali — tanpa tampilan UI.',
    previewLabel: 'Pratinjau CV Langsung (A4)',
    exportGenerating: 'Keur nyieun CV anjeun...',
    exportWait: 'Sakedap nya, KangToa keur gawe keras! 😄',
    langModalTitle: 'Setelan Basa & Persona KangToa',
    langCtrlUI: 'Basa UI & Salam KangToa',
    langCtrlUINote: 'Ngatur tab, tombol, label & tips KangToa.',
    langCtrlCV: 'Basa AI & Judul Bagian CV',
    langCtrlCVNote: 'Ngatur judul bagian CV, poin AI & penjelasan panyaluyuan.',
    langCtrlExport: 'Aturan Basa Ekspor PDF / JPG',
    langCtrlExportNote: 'Mastijkeun file ekspor ngagunakeun basa nu bener.',
    langPresetsTitle: 'Preset Hiji Klik',
    langSavedNote: 'Setelan disimpen otomatis.',
    langApplyBtn: 'Terapkeun & Tutup',
    exportRuleFollowCV: 'Nuturkeun Basa Draf CV',
    exportRuleFollowUI: 'Nuturkeun Basa UI Aktif',
    exportRuleLockEN: 'Konci ka Basa Inggris',
    exportRuleLockID: 'Konci ka Basa Indonesia',
    exportRuleLockSU: 'Konci ka Basa Sunda',
    cvSecSummary: 'Ringkesan Profésional',
    cvSecEducation: 'Atikan',
    cvSecSkills: 'Kamampuan',
    cvSecProjects: 'Proyék & Kagiatan',
    cvSecOrganizations: 'Organisasi & Sukarelawan',
    cvSecAchievements: 'Prestasi & Sértifikasi',
    cvHardSkills: 'Hard Skill',
    cvSoftSkills: 'Soft Skill',
    scoreOutstanding: 'CV Mantap Pisan! 🎉',
    scoreGreat: 'Geus Alus!',
    scoreGood: 'Maju Terus!',
    scoreStarted: 'Mimiti Jalan',
    scoreBeginning: 'Kakara Dimimitian',
    scoreHintReady: 'CV anjeun geus lengkep jeung siap dikirim. Hébat!',
    scoreHintDetails: 'Tambah sababaraha detil deui sangkan leuwih sae.',
    scoreHintSkills: 'Terus eusian kamampuan jeung proyék.',
    scoreHintInfo: 'Eusian info pribadi jeung atikan heula.',
    scoreHintBegin: 'Eusian info pribadi anjeun heula nya. Ulah sieun!',
    toastCopied: '✓ Link CV geus disalin!',
    toastCopiedFallback: '✓ Link CV disalin!',
    toastPreviewOn: '👁 Mode pratinjau umum AKTIP',
    toastEditorOn: '✏️ Mode éditor AKTIP',
    toastSampleConfirm: 'Muat data conto fresh graduate? Ieu bakal nimpah data anjeun ayeuna.',
    toastSampleLoaded: '✓ Data conto dimuat!',
    toastExported: '✓ Data CV berhasil diekspor!',
    toastImported: '✓ Data CV berhasil diimpor!',
    toastImportError: '✗ File JSON teu valid. Coba deui.',
    toastExtractEmpty: '✗ Caritakeun heula kagiatan anjeun nya.',
    toastExtractShort: '✗ Tulis sahenteuna hiji kagiatan.',
    toastExtractDone: '✦ {n} poin CV berhasil diekstrak!',
    toastBulletAdded: '✓ Poin ditambahkeun ka bagian Proyék!',
    toastAIApplied: '▶ Rekomendasi KangToa-AI diterapkeun!',
    toastPDFDone: '✓ PDF berhasil diunduh!',
    toastPDFFail: '✗ Ekspor PDF gagal. Coba deui.',
    toastJPGDone: '✓ JPG berhasil diunduh!',
    toastJPGFail: '✗ Ekspor JPG gagal. Coba deui.',
    toastLangApplied: '✓ Setelan basa diterapkeun!',
    btnAddBullet: '+ Tambah',
    btnBulletAdded: '✓ Ditambahkeun',
    aiProjectTitle: 'Kagiatan Hasil Ékstrak AI',
    chartLabel: 'Kalengkepan CV (%)',
    scoreKeyInfo: 'Info',
    scoreKeySummary: 'Ringkesan',
    scoreKeyEducation: 'Atikan',
    scoreKeySkills: 'Kamampuan',
    scoreKeyProjects: 'Proyék',
    scoreKeyOrgs: 'Organisasi',
    scoreKeyAchievements: 'Prestasi',
    cvFooter: 'Dijieun ku DudungToa SmartCV · KangToaProject.cloud',
    kangToaGreeting: '✨ Wilujeng sumping! KangToa ieu mah, hayu urang nyieun CV anu keren bareng! Teu susah, insyaAllah! 😄'
  }
};

/** Get a translation string for the UI language */
function t(key) {
  return (T[langState.ui] && T[langState.ui][key]) || (T.en[key]) || key;
}

/** Get a translation for the CV/AI output language */
function tc(key) {
  return (T[langState.cv] && T[langState.cv][key]) || (T.en[key]) || key;
}

/** Get a translation for the effective export language */
function te(key) {
  const lang = resolveExportLang();
  return (T[lang] && T[lang][key]) || (T.en[key]) || key;
}

/* ── Apply UI translations to all data-i18n elements ── */
function applyUITranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    const val = t(key);
    if (val) el.placeholder = val;
  });
  document.querySelectorAll('[data-i18n-opt]').forEach(el => {
    const key = el.dataset.i18nOpt;
    const val = t(key);
    if (val) el.textContent = val;
  });
  // Update html lang attribute
  const htmlEl = document.getElementById('html-root');
  if (htmlEl) htmlEl.lang = langState.ui === 'su' ? 'su' : langState.ui === 'id' ? 'id' : 'en';
  // Update language badge on header button
  const badge = document.querySelector('#btn-lang-settings .lang-badge');
  const badgeMap = { en: 'EN', id: 'ID', su: 'SU' };
  if (badge) badge.textContent = badgeMap[langState.ui] || 'EN';
  // Update KangToa greeting
  const greetingEl = document.getElementById('kangtoa-greeting');
  if (greetingEl) greetingEl.textContent = t('kangToaGreeting');
}

/* ════════════════════════════════════════════
   AI EXTRACT RULES — Multilingual Templates
════════════════════════════════════════════ */
const MULTILINGUAL_EXTRACT_RULES = {
  en: [
    {
      keywords: ['cash','money','fund','finance','budget','payment','bank','accounting','bookkeep','invoice','receipt','treasurer'],
      category: 'Finance', catClass: 'cat-finance',
      templates: [
        'Managed financial records and cash flow tracking, ensuring accuracy in daily transactions.',
        'Recorded and reconciled funds, contributing to transparent financial operations.',
        'Maintained financial documentation and reports to support data-driven decision-making.'
      ]
    },
    {
      keywords: ['lead','organiz','coordinat','manag','team','group','committee','chair','head','supervis','facilitat'],
      category: 'Leadership', catClass: 'cat-leadership',
      templates: [
        'Led and coordinated team activities, ensuring smooth execution of tasks and meetings.',
        'Organized group workflows and delegated responsibilities to maximize team productivity.',
        'Facilitated team collaboration and resolved operational challenges proactively.'
      ]
    },
    {
      keywords: ['code','program','software','app','website','tech','data','excel','design','canva','tool','system','digital','automat'],
      category: 'Technical', catClass: 'cat-technical',
      templates: [
        'Utilized digital tools to streamline workflows and improve operational efficiency.',
        'Designed and produced digital assets/documents, contributing to project deliverables.',
        'Applied technical skills to analyze data and generate actionable insights.'
      ]
    },
    {
      keywords: ['teach','tutor','mentor','student','class','school','educate','train','instruct','help learn'],
      category: 'Academic', catClass: 'cat-academic',
      templates: [
        'Supported peers in academic activities, fostering collaborative learning environments.',
        'Assisted in organizing educational materials and resources for group study sessions.',
        'Mentored and guided classmates, improving overall group academic performance.'
      ]
    },
    {
      keywords: ['event','volunteer','community','social','charity','public','help','assist','support','outreach','campaign'],
      category: 'Social/Community', catClass: 'cat-social',
      templates: [
        'Volunteered in community programs, supporting participants with activities and resources.',
        'Assisted in organizing community events, coordinating logistics and participant engagement.',
        'Contributed to social outreach initiatives that positively impacted the local community.'
      ]
    },
    {
      keywords: ['creat','content','write','design','media','post','instagram','blog','video','art','photo','produc'],
      category: 'Creative', catClass: 'cat-creative',
      templates: [
        'Produced engaging digital content that grew audience engagement and brand visibility.',
        'Designed visually compelling materials using creative tools to support communications.',
        'Created and curated content across platforms, maintaining consistency in messaging.'
      ]
    }
  ],
  id: [
    {
      keywords: ['kas','uang','dana','keuangan','anggaran','pembayaran','bank','akuntansi','pembukuan','faktur','kuitansi','bendahara','cash','money','fund','finance','budget','treasurer'],
      category: 'Keuangan', catClass: 'cat-finance',
      templates: [
        'Mengelola pencatatan keuangan dan pemantauan arus kas untuk memastikan akurasi transaksi harian.',
        'Mencatat dan merekonsiliasi dana keuangan, mendukung operasional yang transparan.',
        'Menyusun dokumentasi dan laporan keuangan sebagai dasar pengambilan keputusan berbasis data.'
      ]
    },
    {
      keywords: ['pimpin','organis','koordinas','kelola','tim','kelompok','komite','ketua','kepala','koordinir','fasilitasi','lead','organiz','team','manage'],
      category: 'Kepemimpinan', catClass: 'cat-leadership',
      templates: [
        'Memimpin dan mengkoordinasikan kegiatan tim untuk memastikan kelancaran pelaksanaan tugas.',
        'Mengatur alur kerja kelompok dan mendelegasikan tanggung jawab guna memaksimalkan produktivitas.',
        'Memfasilitasi kolaborasi tim dan menyelesaikan tantangan operasional secara proaktif.'
      ]
    },
    {
      keywords: ['kode','program','perangkat lunak','aplikasi','website','teknologi','data','excel','desain','canva','alat','sistem','digital','otomasi','code','design','tech'],
      category: 'Teknis', catClass: 'cat-technical',
      templates: [
        'Memanfaatkan alat digital untuk menyederhanakan alur kerja dan meningkatkan efisiensi operasional.',
        'Merancang dan memproduksi aset/dokumen digital sebagai kontribusi pada hasil proyek.',
        'Menerapkan keahlian teknis untuk menganalisis data dan menghasilkan wawasan yang dapat ditindaklanjuti.'
      ]
    },
    {
      keywords: ['mengajar','tutor','mentor','siswa','kelas','sekolah','pendidikan','latih','instruksi','teach','student','educate','school'],
      category: 'Akademik', catClass: 'cat-academic',
      templates: [
        'Mendukung rekan-rekan dalam kegiatan akademik, mendorong lingkungan belajar yang kolaboratif.',
        'Membantu menyusun materi dan sumber belajar untuk sesi belajar kelompok.',
        'Membimbing dan mendampingi teman sekelas sehingga meningkatkan prestasi akademik kelompok secara keseluruhan.'
      ]
    },
    {
      keywords: ['acara','sukarela','komunitas','sosial','amal','publik','bantu','dukung','sosialisasi','kampanye','volunteer','community','event'],
      category: 'Sosial/Komunitas', catClass: 'cat-social',
      templates: [
        'Berpartisipasi dalam program komunitas sebagai relawan, mendukung peserta dengan kegiatan dan sumber daya.',
        'Membantu penyelenggaraan acara komunitas, mengkoordinasikan logistik dan keterlibatan peserta.',
        'Berkontribusi pada kegiatan pengabdian sosial yang memberikan dampak positif bagi masyarakat setempat.'
      ]
    },
    {
      keywords: ['kreatif','konten','tulis','desain','media','posting','instagram','blog','video','seni','foto','produksi','content','write','creative'],
      category: 'Kreatif', catClass: 'cat-creative',
      templates: [
        'Memproduksi konten digital yang menarik sehingga meningkatkan keterlibatan audiens dan visibilitas merek.',
        'Merancang materi visual yang kuat menggunakan alat kreatif untuk mendukung komunikasi.',
        'Membuat dan mengkurasi konten di berbagai platform dengan menjaga konsistensi pesan.'
      ]
    }
  ],
  su: [
    {
      keywords: ['duit','artos','dana','keuangan','anggaran','bayaran','bank','akuntansi','pembukuan','bendahara','cash','money','finance','treasurer'],
      category: 'Kauangan', catClass: 'cat-finance',
      templates: [
        'Ngalola catetan kauangan jeung ngawaskeun arus kas pikeun mastijkeun akurasi transaksi sapoé-poé.',
        'Nyatét jeung ngarekonsiliasi dana, ngadukung operasional anu transparan.',
        'Nyusun dokuméntasi jeung laporan kauangan salaku dasar nyandak kaputusan.'
      ]
    },
    {
      keywords: ['mingpin','ngatur','koordinasi','tim','kelompok','komite','ketua','fasilitasi','lead','team','manage','organiz'],
      category: 'Kapamingpinan', catClass: 'cat-leadership',
      templates: [
        'Mingpin jeung ngakoordinasikeun kagiatan tim sangkan tugas dilaksanakeun ku lancar.',
        'Ngatur alur gawe kelompok jeung ngadelegasikeun tanggung jawab pikeun ningkatkeun produktivitas.',
        'Ngafasilitasi kolaborasi tim jeung ngaréngsékeun tantangan operasional kalawan proaktif.'
      ]
    },
    {
      keywords: ['koding','program','aplikasi','website','teknologi','data','excel','desain','canva','alat','digital','code','tech','design'],
      category: 'Téknis', catClass: 'cat-technical',
      templates: [
        'Ngagunakeun alat digital pikeun nyederhanakeun alur gawe jeung ningkatkeun éfisiensi operasional.',
        'Ngarancang jeung ngahasilkeun aset digital salaku kontribusi kana hasil proyék.',
        'Nerapkeun kaweruh téknis pikeun nganalisis data jeung ngahasilkeun wawasan anu berguna.'
      ]
    },
    {
      keywords: ['ngajar','tutor','mentor','murid','kelas','sakola','atikan','latihan','teach','student','school','educate'],
      category: 'Akademik', catClass: 'cat-academic',
      templates: [
        'Ngadukung rerencangan dina kagiatan akademik, ngadorong lingkungan diajar anu kolaboratif.',
        'Ngabantosan nyusun bahan ajar jeung sumber diajar pikeun sesi belajar kelompok.',
        'Ngarahkeun jeung ngaping rerencangan sakelas nepi ka prestasi akademik kelompok ningkat.'
      ]
    },
    {
      keywords: ['acara','sukarela','komunitas','sosial','amal','ngabantuan','ngadukung','volunteer','community','event'],
      category: 'Sosial/Komunitas', catClass: 'cat-social',
      templates: [
        'Ilubiung dina program komunitas salaku sukarelawan, ngadukung peserta ku kagiatan jeung sumber daya.',
        'Ngabantosan ngayakeun acara komunitas, ngakoordinasikeun logistik jeung keterlibatan peserta.',
        'Méré kontribusi kana kagiatan pengabdian sosial anu masihan dampak positif ka masarakat.'
      ]
    },
    {
      keywords: ['kréatif','konten','nulis','desain','media','posting','instagram','blog','video','seni','foto','content','write','creative'],
      category: 'Kréatif', catClass: 'cat-creative',
      templates: [
        'Ngahasilkeun konten digital anu narik perhatian nepi ka keterlibatan audiens meningkat.',
        'Ngarancang materi visual anu kuat ngagunakeun alat kreatif pikeun ngadukung komunikasi.',
        'Nyieun jeung ngakurasi konten di rupa-rupa platform kalayan jaga konsistensi pesan.'
      ]
    }
  ]
};

/* ── Tailoring explanations in all 3 languages ── */
const TAILORING_EXPLANATIONS = {
  en: {
    general: `<strong>General Mode</strong> — All sections are visible for a comprehensive CV.<br><br>• <strong>Summary</strong>: Gives recruiters a quick overview of who you are.<br>• <strong>Education</strong>: Essential as your primary qualification.<br>• <strong>Skills</strong>: Shows your toolset and interpersonal strengths.<br>• <strong>Projects</strong>: Demonstrates applied skills and initiative.<br>• <strong>Organizations</strong>: Shows leadership and community involvement.<br>• <strong>Achievements</strong>: Highlights your recognition and certifications.`,
    job: `<strong>Job Application Mode</strong> — Prioritizing Skills, Projects & Achievements.<br><br>✅ <strong>Shown</strong>: Summary, Skills, Projects, Achievements, Education<br>⚫ <strong>Hidden</strong>: Organizations/Volunteering<br><br><em>Why?</em> Employers want to quickly see what you can <em>do</em>. Skills and Projects prove technical ability and initiative. Organizations are deprioritized unless directly relevant to the role.`,
    scholarship: `<strong>Scholarship Mode</strong> — Prioritizing Education, Achievements & Volunteering.<br><br>✅ <strong>Shown</strong>: Summary, Education, Achievements, Organizations, Skills<br>⚫ <strong>Hidden</strong>: Projects/Activities<br><br><em>Why?</em> Scholarship committees care most about academic standing, community service, and formal recognitions. Projects are hidden to keep focus on the academic and community impact narrative.`
  },
  id: {
    general: `<strong>Mode Umum</strong> — Semua bagian terlihat untuk CV yang komprehensif.<br><br>• <strong>Ringkasan</strong>: Memberi rekruter gambaran singkat tentang kamu.<br>• <strong>Pendidikan</strong>: Penting sebagai kualifikasi utama.<br>• <strong>Keahlian</strong>: Menunjukkan kemampuan teknis dan interpersonalmu.<br>• <strong>Proyek</strong>: Membuktikan keahlian yang diterapkan dan inisiatif.<br>• <strong>Organisasi</strong>: Menunjukkan kepemimpinan dan keterlibatan komunitas.<br>• <strong>Prestasi</strong>: Menyoroti pengakuan dan sertifikasimu.`,
    job: `<strong>Mode Lamaran Kerja</strong> — Memprioritaskan Keahlian, Proyek & Prestasi.<br><br>✅ <strong>Ditampilkan</strong>: Ringkasan, Keahlian, Proyek, Prestasi, Pendidikan<br>⚫ <strong>Disembunyikan</strong>: Organisasi/Kesukarelaan<br><br><em>Mengapa?</em> Perekrut ingin segera melihat apa yang bisa kamu <em>lakukan</em>. Keahlian dan Proyek membuktikan kemampuan teknis dan inisiatif. Organisasi dikesampingkan kecuali relevan langsung dengan peran.`,
    scholarship: `<strong>Mode Beasiswa</strong> — Memprioritaskan Pendidikan, Prestasi & Kesukarelaan.<br><br>✅ <strong>Ditampilkan</strong>: Ringkasan, Pendidikan, Prestasi, Organisasi, Keahlian<br>⚫ <strong>Disembunyikan</strong>: Proyek/Aktivitas<br><br><em>Mengapa?</em> Panitia beasiswa paling memperhatikan prestasi akademik, pengabdian masyarakat, dan pengakuan formal. Proyek disembunyikan agar fokus pada narasi dampak akademik dan komunitas.`
  },
  su: {
    general: `<strong>Mode Umum</strong> — Kabéh bagian katingali pikeun CV anu lengkep.<br><br>• <strong>Ringkesan</strong>: Méré gambaran gancang ka rekruter ngeunaan anjeun.<br>• <strong>Atikan</strong>: Penting pisan salaku kualifikasi utama.<br>• <strong>Kamampuan</strong>: Nembongkeun kaweruh téknis jeung interpersonal anjeun.<br>• <strong>Proyék</strong>: Buktina kamampuan dipraktékan jeung inisiatif.<br>• <strong>Organisasi</strong>: Nembongkeun kapamingpinan jeung keterlibatan komunitas.<br>• <strong>Prestasi</strong>: Nyorot pangakuan jeung sértifikasi anjeun.`,
    job: `<strong>Mode Lamaran Kerja</strong> — KangToa ngutamakaun Kamampuan, Proyék & Prestasi.<br><br>✅ <strong>Ditampilkeun</strong>: Ringkesan, Kamampuan, Proyék, Prestasi, Atikan<br>⚫ <strong>Disumputkeun</strong>: Organisasi/Sukarelawan<br><br><em>Naha?</em> Rekruter hayang gancang ningali naon anu bisa anjeun <em>laksanakeun</em>. Kamampuan jeung Proyék mbuktoskeun inisiatif. Organisasi dikesampingkeun kecuali relevan langsung. Hehehe, sing percaya diri!`,
    scholarship: `<strong>Mode Beasiswa</strong> — KangToa ngutamakaun Atikan, Prestasi & Sukarelawan.<br><br>✅ <strong>Ditampilkeun</strong>: Ringkesan, Atikan, Prestasi, Organisasi, Kamampuan<br>⚫ <strong>Disumputkeun</strong>: Proyék/Kagiatan<br><br><em>Naha?</em> Panitia beasiswa paling miharep prestasi akademik, pengabdian masarakat, jeung pangakuan formal. Proyék disumputkeun sangkan fokus kana narasi dampak akademik jeung komunitas. KangToa yakin anjeun bisa!`
  }
};

/* ════════════════════════════════════════════
   1. STATE — Single source of truth
════════════════════════════════════════════ */
const DEFAULT_STATE = {
  handle: 'dudungtoa',
  personalInfo: {
    name: '', title: '', email: '', phone: '', location: '', linkedin: ''
  },
  sectionVisibility: {
    summary: true, education: true, skills: true,
    projects: true, organizations: true, achievements: true
  },
  summary: '',
  education: [],
  hardSkills: '',
  softSkills: '',
  projects: [],
  organizations: [],
  achievements: []
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

/* ════════════════════════════════════════════
   2. SAMPLE DATA
════════════════════════════════════════════ */
const SAMPLE_DATA = {
  handle: 'budi-santoso',
  personalInfo: {
    name: 'Budi Santoso',
    title: 'Fresh Graduate — Business Administration',
    email: 'budi.santoso@email.com',
    phone: '+62 812 3456 7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'linkedin.com/in/budisantoso'
  },
  sectionVisibility: {
    summary: true, education: true, skills: true,
    projects: true, organizations: true, achievements: true
  },
  summary: 'Motivated fresh graduate from SMKN 1 Jakarta, majoring in Business Administration, with hands-on experience in operational coordination, cash management, and community organizing. Eager to contribute analytical and collaborative skills to a dynamic team.',
  education: [
    {
      school: 'SMKN 1 Jakarta',
      degree: 'Vocational High School',
      field: 'Business Administration',
      startYear: '2021',
      endYear: '2024',
      gpa: '88.5 / 100',
      description: ''
    }
  ],
  hardSkills: 'Microsoft Excel, Google Workspace, Canva, Basic Bookkeeping, Social Media Management, Data Entry',
  softSkills: 'Communication, Teamwork, Problem Solving, Time Management, Adaptability, Leadership',
  projects: [
    {
      title: 'Class Mini Cooperative — Treasurer',
      role: 'Treasurer & Record Keeper',
      startDate: 'Jan 2023',
      endDate: 'Dec 2023',
      bullets: 'Managed weekly cash flow records for a 30-member class cooperative with IDR 5M+ monthly transactions.\nCreated monthly financial summary reports using Microsoft Excel, reducing reporting time by 40%.\nCoordinated with 3 committee members to ensure transparent fund allocation.'
    },
    {
      title: 'School Social Media Campaign — #BisaMaju',
      role: 'Content Creator & Coordinator',
      startDate: 'Mar 2023',
      endDate: 'May 2023',
      bullets: 'Designed and scheduled 20+ Instagram posts using Canva, growing the school account by 300 followers.\nDrafted weekly content calendars aligned with school events and community interests.\nCollaborated with the student council to promote scholarship information.'
    }
  ],
  organizations: [
    {
      org: 'OSIS SMKN 1 Jakarta',
      role: 'Secretary — Public Relations Division',
      startDate: '2022',
      endDate: '2023',
      description: 'Drafted official letters and meeting minutes for 15+ school events.\nCoordinated inter-school communication for a 500-participant regional student summit.'
    },
    {
      org: 'Youth Volunteer Network Jakarta',
      role: 'Community Volunteer',
      startDate: 'Jun 2023',
      endDate: 'Aug 2023',
      description: 'Participated in 4 community outreach programs, assisting 200+ underprivileged families with basic necessities.\nHelped organize logistics and registration for a district-level blood donation drive.'
    }
  ],
  achievements: [
    {
      title: '2nd Place — School Business Plan Competition',
      issuer: 'SMKN 1 Jakarta',
      date: 'Oct 2023',
      description: 'Developed a sustainable local snack business plan, awarded runner-up among 25 teams.'
    },
    {
      title: 'Google Digital Marketing Foundations Certificate',
      issuer: 'Google / Coursera',
      date: 'Jul 2023',
      description: 'Completed 10-hour course covering SEO basics, social media strategy, and analytics fundamentals.'
    }
  ]
};

/* ════════════════════════════════════════════
   3. UTILITY HELPERS
════════════════════════════════════════════ */
/** Safe innerText setter — prevents XSS in CV render */
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text || '';
}

/** Show a toast message */
function showToast(msg, duration = 2500) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/** Slugify a string into URL-safe handle */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    || 'dudungtoa';
}

/** Generate unique IDs for list items */
let _uid = Date.now();
function uid() { return 'item-' + (_uid++); }

/** Sanitize multiline text into array of bullet strings */
function parseBullets(raw) {
  return (raw || '')
    .split('\n')
    .map(l => l.trim().replace(/^[-•▸*]\s*/, ''))
    .filter(Boolean);
}

/* ════════════════════════════════════════════
   4. LOCALSTORAGE — Save / Load
════════════════════════════════════════════ */
const LS_KEY = 'dudungtoa_smartcv_v1';

function saveToStorage() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('localStorage save failed:', e);
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const loaded = JSON.parse(raw);
      // Deep merge to handle new fields added in future versions
      state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), loaded);
    }
  } catch (e) {
    console.warn('localStorage load failed:', e);
  }
}

/* ════════════════════════════════════════════
   5. POPULATE EDITOR FROM STATE
════════════════════════════════════════════ */
function populateEditor() {
  // Handle
  document.getElementById('field-handle').value = state.handle || '';

  // Personal Info
  document.getElementById('field-name').value     = state.personalInfo.name     || '';
  document.getElementById('field-title').value    = state.personalInfo.title    || '';
  document.getElementById('field-email').value    = state.personalInfo.email    || '';
  document.getElementById('field-phone').value    = state.personalInfo.phone    || '';
  document.getElementById('field-location').value = state.personalInfo.location || '';
  document.getElementById('field-linkedin').value = state.personalInfo.linkedin || '';

  // Summary
  document.getElementById('field-summary').value = state.summary || '';

  // Skills
  document.getElementById('field-hard-skills').value = state.hardSkills || '';
  document.getElementById('field-soft-skills').value = state.softSkills || '';

  // Section toggles — sync checkbox + visible label text
  Object.keys(state.sectionVisibility).forEach(key => {
    const el = document.getElementById('toggle-' + key);
    if (!el) return;
    el.checked = state.sectionVisibility[key];
    const labelEl = el.closest('label')?.querySelector('.toggle-label');
    if (labelEl) labelEl.textContent = el.checked ? 'Show' : 'Hide';
  });

  // Dynamic lists
  renderEducationEditor();
  renderProjectsEditor();
  renderOrganizationsEditor();
  renderAchievementsEditor();
}

/* ════════════════════════════════════════════
   6. DYNAMIC LIST RENDERERS (Editor side)
════════════════════════════════════════════ */

/* ── Education ── */
function renderEducationEditor() {
  const container = document.getElementById('education-list');
  container.innerHTML = '';
  state.education.forEach((edu, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.innerHTML = `
      <button class="remove-btn" data-idx="${idx}" data-type="education" title="Remove">✕</button>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">School / Institution</label>
          <input class="field-input" data-field="school" data-idx="${idx}" data-type="education" value="${escHtml(edu.school||'')}" placeholder="School name" />
        </div>
        <div>
          <label class="field-label">Degree Level</label>
          <input class="field-input" data-field="degree" data-idx="${idx}" data-type="education" value="${escHtml(edu.degree||'')}" placeholder="e.g., Vocational HS" />
        </div>
      </div>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">Field of Study / Major</label>
          <input class="field-input" data-field="field" data-idx="${idx}" data-type="education" value="${escHtml(edu.field||'')}" placeholder="e.g., Business Administration" />
        </div>
        <div>
          <label class="field-label">GPA / Score</label>
          <input class="field-input" data-field="gpa" data-idx="${idx}" data-type="education" value="${escHtml(edu.gpa||'')}" placeholder="e.g., 3.75 / 4.00" />
        </div>
      </div>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">Start Year</label>
          <input class="field-input" data-field="startYear" data-idx="${idx}" data-type="education" value="${escHtml(edu.startYear||'')}" placeholder="2021" />
        </div>
        <div>
          <label class="field-label">End Year</label>
          <input class="field-input" data-field="endYear" data-idx="${idx}" data-type="education" value="${escHtml(edu.endYear||'')}" placeholder="2024 / Present" />
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ── Projects ── */
function renderProjectsEditor() {
  const container = document.getElementById('projects-list');
  container.innerHTML = '';
  state.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.innerHTML = `
      <button class="remove-btn" data-idx="${idx}" data-type="projects" title="Remove">✕</button>
      <div class="item-field-row">
        <div>
          <label class="field-label">Project / Activity Title</label>
          <input class="field-input" data-field="title" data-idx="${idx}" data-type="projects" value="${escHtml(proj.title||'')}" placeholder="e.g., Class Mini Cooperative" />
        </div>
      </div>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">Your Role</label>
          <input class="field-input" data-field="role" data-idx="${idx}" data-type="projects" value="${escHtml(proj.role||'')}" placeholder="Treasurer, Leader..." />
        </div>
        <div>
          <label class="field-label">Period</label>
          <input class="field-input" data-field="startDate" data-idx="${idx}" data-type="projects" value="${escHtml(proj.startDate||'')}" placeholder="Jan 2023" />
        </div>
      </div>
      <div class="item-field-row">
        <div>
          <label class="field-label">Bullet Points <span class="text-slate-400 font-normal">(one per line)</span></label>
          <textarea class="field-input h-20 resize-none" data-field="bullets" data-idx="${idx}" data-type="projects" placeholder="Managed cash flow records...\nCreated monthly reports...">${escHtml(proj.bullets||'')}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ── Organizations ── */
function renderOrganizationsEditor() {
  const container = document.getElementById('organizations-list');
  container.innerHTML = '';
  state.organizations.forEach((org, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.innerHTML = `
      <button class="remove-btn" data-idx="${idx}" data-type="organizations" title="Remove">✕</button>
      <div class="item-field-row">
        <div>
          <label class="field-label">Organization Name</label>
          <input class="field-input" data-field="org" data-idx="${idx}" data-type="organizations" value="${escHtml(org.org||'')}" placeholder="e.g., OSIS / Youth Club" />
        </div>
      </div>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">Your Role</label>
          <input class="field-input" data-field="role" data-idx="${idx}" data-type="organizations" value="${escHtml(org.role||'')}" placeholder="Secretary, Member..." />
        </div>
        <div>
          <label class="field-label">Period</label>
          <input class="field-input" data-field="startDate" data-idx="${idx}" data-type="organizations" value="${escHtml(org.startDate||'')}" placeholder="2022–2023" />
        </div>
      </div>
      <div class="item-field-row">
        <div>
          <label class="field-label">Activities / Impact <span class="text-slate-400 font-normal">(one per line)</span></label>
          <textarea class="field-input h-20 resize-none" data-field="description" data-idx="${idx}" data-type="organizations" placeholder="Drafted official letters...\nCoordinated events...">${escHtml(org.description||'')}</textarea>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/* ── Achievements ── */
function renderAchievementsEditor() {
  const container = document.getElementById('achievements-list');
  container.innerHTML = '';
  state.achievements.forEach((ach, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.innerHTML = `
      <button class="remove-btn" data-idx="${idx}" data-type="achievements" title="Remove">✕</button>
      <div class="item-field-row">
        <div>
          <label class="field-label">Title / Award / Certificate</label>
          <input class="field-input" data-field="title" data-idx="${idx}" data-type="achievements" value="${escHtml(ach.title||'')}" placeholder="e.g., 2nd Place Business Plan Competition" />
        </div>
      </div>
      <div class="item-field-row cols-2">
        <div>
          <label class="field-label">Issuer / Institution</label>
          <input class="field-input" data-field="issuer" data-idx="${idx}" data-type="achievements" value="${escHtml(ach.issuer||'')}" placeholder="School / Google / etc." />
        </div>
        <div>
          <label class="field-label">Date</label>
          <input class="field-input" data-field="date" data-idx="${idx}" data-type="achievements" value="${escHtml(ach.date||'')}" placeholder="Oct 2023" />
        </div>
      </div>
      <div class="item-field-row">
        <div>
          <label class="field-label">Description <span class="text-slate-400 font-normal">(optional)</span></label>
          <input class="field-input" data-field="description" data-idx="${idx}" data-type="achievements" value="${escHtml(ach.description||'')}" placeholder="Brief description..." />
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

/** Escape HTML special characters for safe attribute injection */
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ════════════════════════════════════════════
   7. CV PREVIEW RENDERER
════════════════════════════════════════════ */
function renderCVPreview() {
  const p = state.personalInfo;

  // Name & Role
  setText('cv-name', p.name || 'Your Name');
  setText('cv-title-role', p.title || 'Target Role / Job Title');

  // Contact items
  updateContact('cv-email-display',    p.email,    p.email);
  updateContact('cv-phone-display',    p.phone,    p.phone);
  updateContact('cv-location-display', p.location, p.location);
  updateContact('cv-linkedin-display', p.linkedin, p.linkedin);

  // Live URL
  const handle = state.handle || slugify(p.name) || 'dudungtoa';
  document.getElementById('live-url-display').textContent =
    `https://cv.kangtoaproject.cloud/${handle}`;

  // Summary
  setText('cv-summary-text', state.summary || '—');

  // CV section titles — controlled by cv language
  const _cvSecs = { summary:'cvSecSummary', education:'cvSecEducation', skills:'cvSecSkills', projects:'cvSecProjects', organizations:'cvSecOrganizations', achievements:'cvSecAchievements' };
  Object.entries(_cvSecs).forEach(([key, tkey]) => {
    const sec = document.getElementById('cv-section-' + key);
    if (sec) { const h2 = sec.querySelector('h2.cv-section-title'); if (h2) h2.textContent = tc(tkey); }
  });
  // CV footer
  const _footerSpan = document.querySelector('#cv-document .cv-footer span');
  if (_footerSpan) _footerSpan.textContent = tc('cvFooter');

  // Education
  renderCVList(
    'cv-education-list',
    state.education,
    (edu) => `
      <div class="cv-item">
        <div class="cv-item-left">
          <div class="cv-item-title">${escHtml(edu.school)}</div>
          <div class="cv-item-subtitle">${escHtml(edu.degree)}${edu.field ? ' — ' + escHtml(edu.field) : ''}</div>
          ${edu.gpa ? `<div class="cv-item-subtitle" style="font-style:normal;font-size:10px;color:#2563EB;">GPA/Score: ${escHtml(edu.gpa)}</div>` : ''}
        </div>
        <div class="cv-item-date">${escHtml(edu.startYear || '')}${(edu.startYear && edu.endYear) ? ' – ' : ''}${escHtml(edu.endYear || '')}</div>
      </div>
    `
  );

  // Skills — category titles use cv language
  const hardList = state.hardSkills.split(',').map(s => s.trim()).filter(Boolean);
  const softList = state.softSkills.split(',').map(s => s.trim()).filter(Boolean);
  const skillsEl = document.getElementById('cv-skills-content');
  skillsEl.innerHTML = '';
  if (hardList.length) {
    skillsEl.innerHTML += `
      <div>
        <div class="cv-skills-category-title">${escHtml(tc('cvHardSkills'))}</div>
        <div class="cv-skill-tags">${hardList.map(s => `<span class="cv-skill-tag">${escHtml(s)}</span>`).join('')}</div>
      </div>
    `;
  }
  if (softList.length) {
    skillsEl.innerHTML += `
      <div>
        <div class="cv-skills-category-title">${escHtml(tc('cvSoftSkills'))}</div>
        <div class="cv-skill-tags">${softList.map(s => `<span class="cv-skill-tag">${escHtml(s)}</span>`).join('')}</div>
      </div>
    `;
  }
  if (!hardList.length && !softList.length) {
    skillsEl.innerHTML = '<p class="cv-paragraph">—</p>';
  }

  // Projects
  renderCVList(
    'cv-projects-list',
    state.projects,
    (proj) => {
      const bullets = parseBullets(proj.bullets);
      return `
        <div class="cv-item" style="flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;width:100%;">
            <div class="cv-item-left">
              <div class="cv-item-title">${escHtml(proj.title)}</div>
              ${proj.role ? `<div class="cv-item-subtitle">${escHtml(proj.role)}</div>` : ''}
            </div>
            ${proj.startDate ? `<div class="cv-item-date">${escHtml(proj.startDate)}</div>` : ''}
          </div>
          ${bullets.length ? `<ul class="cv-bullet-list">${bullets.map(b => `<li>${escHtml(b)}</li>`).join('')}</ul>` : ''}
        </div>
      `;
    }
  );

  // Organizations
  renderCVList(
    'cv-organizations-list',
    state.organizations,
    (org) => {
      const bullets = parseBullets(org.description);
      return `
        <div class="cv-item" style="flex-direction:column;gap:4px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;width:100%;">
            <div class="cv-item-left">
              <div class="cv-item-title">${escHtml(org.org)}</div>
              ${org.role ? `<div class="cv-item-subtitle">${escHtml(org.role)}</div>` : ''}
            </div>
            ${org.startDate ? `<div class="cv-item-date">${escHtml(org.startDate)}</div>` : ''}
          </div>
          ${bullets.length ? `<ul class="cv-bullet-list">${bullets.map(b => `<li>${escHtml(b)}</li>`).join('')}</ul>` : ''}
        </div>
      `;
    }
  );

  // Achievements
  renderCVList(
    'cv-achievements-list',
    state.achievements,
    (ach) => `
      <div class="cv-item">
        <div class="cv-item-left">
          <div class="cv-item-title">${escHtml(ach.title)}</div>
          ${ach.issuer ? `<div class="cv-item-subtitle">${escHtml(ach.issuer)}</div>` : ''}
          ${ach.description ? `<div class="cv-paragraph" style="margin-top:2px;">${escHtml(ach.description)}</div>` : ''}
        </div>
        ${ach.date ? `<div class="cv-item-date">${escHtml(ach.date)}</div>` : ''}
      </div>
    `
  );

  // Apply section visibility
  applyVisibility();

  // Update insights
  updateInsights();
}

/** Helper: render a list of items into a CV container */
function renderCVList(containerId, items, templateFn) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!items || items.length === 0) {
    el.innerHTML = '<p class="cv-paragraph">—</p>';
    return;
  }
  el.innerHTML = items.map(templateFn).join('');
}

/** Show/hide contact item — only shows if value is truthy */
function updateContact(id, value, text) {
  const el = document.getElementById(id);
  if (!el) return;
  if (value && value.trim()) {
    el.classList.remove('hidden');
    const span = el.querySelector('span');
    if (span) span.textContent = text.trim();
  } else {
    el.classList.add('hidden');
  }
}

/** Apply section visibility toggles to CV sections */
function applyVisibility() {
  const sections = ['summary', 'education', 'skills', 'projects', 'organizations', 'achievements'];
  sections.forEach(key => {
    const cvSection = document.getElementById('cv-section-' + key);
    if (cvSection) {
      if (state.sectionVisibility[key]) {
        cvSection.classList.remove('cv-hidden');
      } else {
        cvSection.classList.add('cv-hidden');
      }
    }
  });
}

/* ════════════════════════════════════════════
   8. INSIGHTS & CHART
════════════════════════════════════════════ */
let skillsChartInstance = null;

function updateInsights() {
  const scores = computeSectionScores();
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxTotal = Object.keys(scores).length * 100;
  const overall = Math.round((total / maxTotal) * 100);

  // Circle progress
  const circumference = 2 * Math.PI * 15.9155;
  const dash = (overall / 100) * circumference;
  const circle = document.getElementById('score-circle');
  if (circle) {
    circle.style.strokeDasharray = `${dash.toFixed(2)} ${circumference.toFixed(2)}`;
    // Color: red < 40, yellow < 70, blue >= 70
    circle.style.stroke = overall < 40 ? '#EF4444' : overall < 70 ? '#F59E0B' : '#2563EB';
  }
  setText('score-display', overall + '%');

  const { label, hint } = getScoreLabel(overall);
  setText('score-label', label);
  setText('score-hint', hint);

  // Fill bars
  const container = document.getElementById('section-fill-bars');
  if (container) {
    container.innerHTML = Object.entries(scores).map(([key, pct]) => `
      <div class="fill-bar-row">
        <span class="fill-bar-label">${key}</span>
        <div class="fill-bar-track"><div class="fill-bar-fill" style="width:${pct}%"></div></div>
        <span class="fill-bar-pct">${pct}%</span>
      </div>
    `).join('');
  }

  // Chart
  updateChart(scores);
}

function computeSectionScores() {
  const p = state.personalInfo;
  const infoFields = ['name', 'title', 'email', 'phone', 'location', 'linkedin'];
  const infoPct = Math.round((infoFields.filter(f => p[f] && p[f].trim()).length / infoFields.length) * 100);

  const summaryPct = state.summary && state.summary.trim().length > 30 ? 100
    : state.summary && state.summary.trim().length > 0 ? 50 : 0;

  const educationPct = state.education.length >= 1 ? 100 : 0;

  const hardCount = state.hardSkills.split(',').filter(s => s.trim()).length;
  const softCount = state.softSkills.split(',').filter(s => s.trim()).length;
  const skillsPct = Math.min(100, Math.round(((hardCount + softCount) / 8) * 100));

  const projectsPct = Math.min(100, state.projects.length * 50);
  const orgsPct     = Math.min(100, state.organizations.length * 50);
  const achPct      = Math.min(100, state.achievements.length * 50);

  return {
    [t('scoreKeyInfo')]:         infoPct,
    [t('scoreKeySummary')]:      summaryPct,
    [t('scoreKeyEducation')]:    educationPct,
    [t('scoreKeySkills')]:       skillsPct,
    [t('scoreKeyProjects')]:     projectsPct,
    [t('scoreKeyOrgs')]:         orgsPct,
    [t('scoreKeyAchievements')]: achPct
  };
}

function getScoreLabel(pct) {
  if (pct >= 90) return { label: t('scoreOutstanding'), hint: t('scoreHintReady') };
  if (pct >= 70) return { label: t('scoreGreat'),       hint: t('scoreHintDetails') };
  if (pct >= 50) return { label: t('scoreGood'),        hint: t('scoreHintSkills') };
  if (pct >= 25) return { label: t('scoreStarted'),     hint: t('scoreHintInfo') };
  return           { label: t('scoreBeginning'),         hint: t('scoreHintBegin') };
}

function updateChart(scores) {
  const ctx = document.getElementById('skills-chart');
  if (!ctx) return;

  const labels = Object.keys(scores);
  const data   = Object.values(scores);
  const colors = ['#2563EB','#7C3AED','#059669','#D97706','#DC2626','#0891B2','#0F172A'];

  if (skillsChartInstance) {
    skillsChartInstance.data.labels = labels;
    skillsChartInstance.data.datasets[0].data = data;
    skillsChartInstance.data.datasets[0].label = t('chartLabel');
    skillsChartInstance.update();
    return;
  }

  skillsChartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: t('chartLabel'),
        data,
        backgroundColor: 'rgba(37,99,235,0.12)',
        borderColor: '#2563EB',
        borderWidth: 2,
        pointBackgroundColor: colors,
        pointRadius: 4,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { stepSize: 25, font: { size: 9 }, color: '#94A3B8', backdropColor: 'transparent' },
          grid: { color: '#E2E8F0' },
          angleLines: { color: '#E2E8F0' },
          pointLabels: { font: { size: 10, weight: '600' }, color: '#334155' }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

/* ════════════════════════════════════════════
   9. EVENT LISTENERS — Editor Inputs
════════════════════════════════════════════ */
function bindEditorEvents() {
  // Debounce for performance
  let saveTimer;
  function debouncedSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveToStorage();
      renderCVPreview();
    }, 180);
  }

  // Handle / subdomain
  document.getElementById('field-handle').addEventListener('input', e => {
    state.handle = slugify(e.target.value) || 'dudungtoa';
    debouncedSave();
  });

  // Personal info fields
  ['name','title','email','phone','location','linkedin'].forEach(field => {
    const el = document.getElementById('field-' + field);
    if (el) el.addEventListener('input', e => {
      state.personalInfo[field] = e.target.value;
      // Auto-generate handle from name if handle is blank
      if (field === 'name' && !document.getElementById('field-handle').value.trim()) {
        state.handle = slugify(e.target.value);
        document.getElementById('field-handle').value = state.handle;
      }
      debouncedSave();
    });
  });

  // Summary
  document.getElementById('field-summary').addEventListener('input', e => {
    state.summary = e.target.value;
    debouncedSave();
  });

  // Skills
  document.getElementById('field-hard-skills').addEventListener('input', e => {
    state.hardSkills = e.target.value;
    debouncedSave();
  });
  document.getElementById('field-soft-skills').addEventListener('input', e => {
    state.softSkills = e.target.value;
    debouncedSave();
  });

  // Section visibility toggles
  ['summary','education','skills','projects','organizations','achievements'].forEach(key => {
    const el = document.getElementById('toggle-' + key);
    if (el) el.addEventListener('change', e => {
      state.sectionVisibility[key] = e.target.checked;
      // Update toggle label
      const label = el.closest('label')?.querySelector('.toggle-label');
      if (label) label.textContent = e.target.checked ? 'Show' : 'Hide';
      debouncedSave();
    });
  });

  // Dynamic list items (delegated)
  document.addEventListener('input', e => {
    const el = e.target;
    const idx = el.dataset.idx;
    const type = el.dataset.type;
    const field = el.dataset.field;
    if (idx === undefined || !type || !field) return;

    const i = parseInt(idx, 10);
    if (type === 'education' && state.education[i]) {
      state.education[i][field] = el.value;
    } else if (type === 'projects' && state.projects[i]) {
      state.projects[i][field] = el.value;
    } else if (type === 'organizations' && state.organizations[i]) {
      state.organizations[i][field] = el.value;
    } else if (type === 'achievements' && state.achievements[i]) {
      state.achievements[i][field] = el.value;
    }
    debouncedSave();
  });

  // Remove buttons (delegated)
  document.addEventListener('click', e => {
    const btn = e.target.closest('.remove-btn');
    if (!btn) return;
    const idx  = parseInt(btn.dataset.idx, 10);
    const type = btn.dataset.type;
    if (type === 'education')     state.education.splice(idx, 1);
    if (type === 'projects')      state.projects.splice(idx, 1);
    if (type === 'organizations') state.organizations.splice(idx, 1);
    if (type === 'achievements')  state.achievements.splice(idx, 1);
    // Re-render the specific editor section
    if (type === 'education')     renderEducationEditor();
    if (type === 'projects')      renderProjectsEditor();
    if (type === 'organizations') renderOrganizationsEditor();
    if (type === 'achievements')  renderAchievementsEditor();
    saveToStorage();
    renderCVPreview();
  });

  // Add buttons
  document.getElementById('btn-add-education').addEventListener('click', () => {
    state.education.push({ school:'', degree:'', field:'', startYear:'', endYear:'', gpa:'', description:'' });
    renderEducationEditor();
    saveToStorage();
    renderCVPreview();
  });
  document.getElementById('btn-add-project').addEventListener('click', () => {
    state.projects.push({ title:'', role:'', startDate:'', endDate:'', bullets:'' });
    renderProjectsEditor();
    saveToStorage();
    renderCVPreview();
  });
  document.getElementById('btn-add-org').addEventListener('click', () => {
    state.organizations.push({ org:'', role:'', startDate:'', endDate:'', description:'' });
    renderOrganizationsEditor();
    saveToStorage();
    renderCVPreview();
  });
  document.getElementById('btn-add-achievement').addEventListener('click', () => {
    state.achievements.push({ title:'', issuer:'', date:'', description:'' });
    renderAchievementsEditor();
    saveToStorage();
    renderCVPreview();
  });
}

/* ════════════════════════════════════════════
   10. TAB SYSTEM
════════════════════════════════════════════ */
function bindTabSystem() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => { c.style.display = 'none'; c.classList.remove('active'); });
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.tab);
      if (target) { target.style.display = 'flex'; target.classList.add('active'); }
    });
  });
}

/* ════════════════════════════════════════════
   11. HEADER CONTROLS
════════════════════════════════════════════ */
function bindHeaderControls() {
  // Copy Link
  document.getElementById('btn-copy-link').addEventListener('click', () => {
    const url = document.getElementById('live-url-display').textContent;
    navigator.clipboard.writeText(url)
      .then(() => showToast(t('toastCopied')))
      .catch(() => {
        const temp = document.createElement('input');
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(t('toastCopiedFallback'));
      });
  });

  // Public Preview Mode toggle
  document.getElementById('toggle-preview-mode').addEventListener('change', e => {
    document.body.classList.toggle('preview-mode', e.target.checked);
    showToast(e.target.checked ? t('toastPreviewOn') : t('toastEditorOn'));
  });

  // Load Sample Data
  document.getElementById('btn-load-sample').addEventListener('click', () => {
    if (confirm(t('toastSampleConfirm'))) {
      state = JSON.parse(JSON.stringify(SAMPLE_DATA));
      saveToStorage();
      populateEditor();
      renderCVPreview();
      showToast(t('toastSampleLoaded'));
    }
  });

  // Export JSON
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `dudungtoa-cv-${state.handle || 'backup'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('toastExported'));
  });

  // Import JSON
  document.getElementById('import-json-input').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), imported);
        saveToStorage();
        populateEditor();
        renderCVPreview();
        showToast(t('toastImported'));
      } catch {
        showToast(t('toastImportError'), 3500);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}

/* ════════════════════════════════════════════
   12. AI POTENTIAL EXTRACTOR (Rule-Based, Multilingual)
════════════════════════════════════════════ */

/** Classify activity using the cv-language rules table */
function classifyActivity(text) {
  const lower = text.toLowerCase();
  const rules = MULTILINGUAL_EXTRACT_RULES[langState.cv] || MULTILINGUAL_EXTRACT_RULES.en;
  for (const rule of rules) {
    if (rule.keywords.some(kw => lower.includes(kw))) return rule;
  }
  // Generic fallback per language
  const generalTemplates = {
    en: ['Demonstrated initiative and responsibility in completing assigned tasks effectively.',
         'Contributed actively to team goals, showing strong dedication and follow-through.',
         'Applied problem-solving and communication skills to handle real-world challenges.'],
    id: ['Menunjukkan inisiatif dan tanggung jawab dalam menyelesaikan tugas yang diberikan secara efektif.',
         'Berkontribusi aktif pada tujuan tim dengan dedikasi tinggi dan komitmen penuh.',
         'Menerapkan keterampilan pemecahan masalah dan komunikasi untuk menghadapi tantangan nyata.'],
    su: ['Nembongkeun inisiatif jeung tanggung jawab dina ngaréngsékeun tugas kalawan éféktif.',
         'Aktif berkontribusi kana tujuan tim kalayan dedikasi jeung komitmen nu kuat.',
         'Nerapkeun kaweruh ngaréngsékeun masalah jeung komunikasi pikeun nyanghareupan tantangan nyata.']
  };
  const tpl = generalTemplates[langState.cv] || generalTemplates.en;
  return { category: langState.cv === 'id' ? 'Umum' : langState.cv === 'su' ? 'Umum' : 'General', catClass: 'cat-other', templates: tpl };
}

function generateBulletPoint(text, rule) {
  const idx = text.length > 80 ? 0 : text.length > 40 ? 1 : 2;
  return rule.templates[Math.min(idx, rule.templates.length - 1)];
}

function bindAIExtractor() {
  document.getElementById('btn-extract-bullets').addEventListener('click', () => {
    const raw = document.getElementById('ai-extractor-input').value.trim();
    if (!raw) { showToast(t('toastExtractEmpty')); return; }

    const sentences = raw
      .split(/[.\n]+/)
      .map(s => s.trim())
      .filter(s => s.length > 8);

    if (sentences.length === 0) { showToast(t('toastExtractShort')); return; }

    const output = document.getElementById('ai-extractor-output');
    const list   = document.getElementById('ai-bullets-list');
    list.innerHTML = '';

    sentences.forEach(sentence => {
      const rule   = classifyActivity(sentence);
      const bullet = generateBulletPoint(sentence, rule);

      const item = document.createElement('div');
      item.className = 'ai-bullet-item';
      item.innerHTML = `
        <span class="ai-bullet-category ${rule.catClass}">${escHtml(rule.category)}</span>
        <span class="ai-bullet-text">${escHtml(bullet)}</span>
        <button class="ai-bullet-add-btn" title="${escHtml(tc('btnAddBullet'))}">${escHtml(tc('btnAddBullet'))}</button>
      `;

      item.querySelector('.ai-bullet-add-btn').addEventListener('click', () => {
        // Find or create AI Extracted entry in projects (key by translated title)
        const aiTitle = tc('aiProjectTitle');
        let aiProject = state.projects.find(p => p.title === aiTitle || p.title === 'AI Extracted Activities' || p.title === 'Aktivitas Hasil Ekstrak AI' || p.title === 'Kagiatan Hasil Ékstrak AI');
        if (!aiProject) {
          aiProject = { title: aiTitle, role: '', startDate: '', endDate: '', bullets: '' };
          state.projects.push(aiProject);
        }
        aiProject.bullets = aiProject.bullets ? aiProject.bullets + '\n' + bullet : bullet;
        renderProjectsEditor();
        saveToStorage();
        renderCVPreview();
        item.querySelector('.ai-bullet-add-btn').textContent = tc('btnBulletAdded');
        item.querySelector('.ai-bullet-add-btn').disabled = true;
        showToast(t('toastBulletAdded'));
      });

      list.appendChild(item);
    });

    output.classList.remove('hidden');
    showToast(t('toastExtractDone').replace('{n}', sentences.length));
  });
}

/* ════════════════════════════════════════════
   13. AI TAILORING AGENT (Multilingual)
════════════════════════════════════════════ */
let selectedTailoringMode = 'general';

// Tailoring visibility rules (section keys are language-independent)
const TAILORING_VISIBILITY = {
  general:    { show: ['summary','education','skills','projects','organizations','achievements'], hide: [] },
  job:        { show: ['summary','education','skills','projects','achievements'], hide: ['organizations'] },
  scholarship:{ show: ['summary','education','skills','achievements','organizations'], hide: ['projects'] }
};

function bindAITailoring() {
  document.querySelectorAll('.tailoring-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tailoring-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedTailoringMode = btn.dataset.mode;
    });
  });

  document.getElementById('btn-run-ai').addEventListener('click', () => {
    const vis = TAILORING_VISIBILITY[selectedTailoringMode];
    if (!vis) return;

    const allSections = ['summary','education','skills','projects','organizations','achievements'];

    allSections.forEach(key => {
      const shouldShow = vis.show.includes(key);
      state.sectionVisibility[key] = shouldShow;
      const toggle = document.getElementById('toggle-' + key);
      if (toggle) {
        toggle.checked = shouldShow;
        const lbl = toggle.closest('label')?.querySelector('.toggle-label');
        if (lbl) lbl.textContent = shouldShow ? t('toggleShow') : t('toggleHide');
      }
    });

    saveToStorage();
    applyVisibility();
    updateInsights();

    // Show localized explanation
    const outputBox   = document.getElementById('ai-tailoring-output');
    const explanation = document.getElementById('ai-tailoring-explanation');
    const langExp = TAILORING_EXPLANATIONS[langState.cv] || TAILORING_EXPLANATIONS.en;
    explanation.innerHTML = langExp[selectedTailoringMode] || langExp.general;
    outputBox.classList.remove('hidden');

    showToast(t('toastAIApplied'));
  });
}

/* ════════════════════════════════════════════
   14. EXPORT — PDF & JPG
════════════════════════════════════════════ */
function bindExportButtons() {
  const pdfBtns = ['btn-download-pdf', 'btn-download-pdf-top'];
  const jpgBtns = ['btn-download-jpg', 'btn-download-jpg-top'];

  pdfBtns.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', exportPDF);
  });
  jpgBtns.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', exportJPG);
  });
}

async function exportPDF() {
  const overlay = document.getElementById('export-overlay');
  overlay.classList.remove('hidden');

  // Apply export language temporarily for CV section titles
  const prevCVLang = langState.cv;
  langState.cv = resolveExportLang();
  renderCVPreview(); // re-render with export language

  const cvEl = document.getElementById('cv-document');
  cvEl.classList.add('exporting-cv');

  const name = (state.personalInfo.name || 'resume').replace(/\s+/g, '_');

  try {
    await html2pdf()
      .set({
        margin:       0,
        filename:     `${name}_DudungToaCV.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          scrollX: 0,
          scrollY: 0,
          width: 794,
          windowWidth: 794
        },
        jsPDF:        { unit: 'px', format: [794, 1123], orientation: 'portrait' },
        pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
      })
      .from(cvEl)
      .save();

    showToast(t('toastPDFDone'));
  } catch (err) {
    console.error('PDF export error:', err);
    showToast(t('toastPDFFail'), 3500);
  } finally {
    cvEl.classList.remove('exporting-cv');
    overlay.classList.add('hidden');
    langState.cv = prevCVLang;
    renderCVPreview(); // restore
  }
}

async function exportJPG() {
  const overlay = document.getElementById('export-overlay');
  overlay.classList.remove('hidden');

  // Apply export language temporarily for CV section titles
  const prevCVLang = langState.cv;
  const exportLang = resolveExportLang();
  langState.cv = exportLang;
  renderCVPreview(); // re-render with export language
  langState.cv = prevCVLang;

  const cvEl = document.getElementById('cv-document');
  cvEl.classList.add('exporting-cv');

  const name = (state.personalInfo.name || 'resume').replace(/\s+/g, '_');

  try {
    const canvas = await html2canvas(cvEl, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      scrollX: 0,
      scrollY: 0,
      width: 794,
      windowWidth: 794,
      backgroundColor: '#ffffff'
    });

    const link    = document.createElement('a');
    link.download = `${name}_DudungToaCV.jpg`;
    link.href     = canvas.toDataURL('image/jpeg', 0.95);
    link.click();

    showToast(t('toastJPGDone'));
  } catch (err) {
    console.error('JPG export error:', err);
    showToast(t('toastJPGFail'), 3500);
  } finally {
    cvEl.classList.remove('exporting-cv');
    overlay.classList.add('hidden');
    // Restore cv language and re-render
    langState.cv = prevCVLang;
    renderCVPreview();
  }
}

/* ════════════════════════════════════════════
   15. RESPONSIVE CV SCALING
════════════════════════════════════════════ */
function scaleCVForScreen() {
  const previewPanel = document.getElementById('preview-panel');
  const cvDoc        = document.getElementById('cv-document');
  if (!previewPanel || !cvDoc) return;

  const panelW = previewPanel.clientWidth - 32; // 16px padding each side
  const cvW    = 794;

  if (panelW < cvW) {
    const scale = Math.max(0.45, panelW / cvW);
    const cvH   = 1123; // A4 pixel height
    cvDoc.style.transform       = `scale(${scale})`;
    cvDoc.style.transformOrigin = 'top center';
    // Collapse the visual whitespace created by scale-shrink
    cvDoc.style.marginBottom    = `-${Math.round(cvH * (1 - scale))}px`;
  } else {
    cvDoc.style.transform    = '';
    cvDoc.style.marginBottom = '';
  }
}

/* ════════════════════════════════════════════
   16. LANGUAGE SETTINGS MODAL
════════════════════════════════════════════ */
function bindLangModal() {
  const backdrop = document.getElementById('lang-modal-backdrop');
  const selUI    = document.getElementById('select-ui-lang');
  const selCV    = document.getElementById('select-cv-lang');
  const selExp   = document.getElementById('select-export-rule');

  /** Open modal and sync dropdowns to current langState */
  function openModal() {
    selUI.value  = langState.ui;
    selCV.value  = langState.cv;
    selExp.value = langState.export;
    // Refresh KangToa greeting for current ui lang
    const greetingEl = document.getElementById('kangtoa-greeting');
    if (greetingEl) greetingEl.textContent = t('kangToaGreeting');
    backdrop.classList.add('modal-open');
  }

  function closeModal() { backdrop.classList.remove('modal-open'); }

  /** Apply current dropdown values to langState, save, re-render */
  function applySettings() {
    langState.ui     = selUI.value;
    langState.cv     = selCV.value;
    langState.export = selExp.value;
    saveLangState();
    applyUITranslations();
    renderCVPreview();
    updateInsights();
    // Update language badge
    const badgeMap = { en: 'EN', id: 'ID', su: 'SU' };
    const badge = document.querySelector('#btn-lang-settings .lang-badge');
    if (badge) badge.textContent = badgeMap[langState.ui] || 'EN';
  }

  // Open / close
  document.getElementById('btn-lang-settings').addEventListener('click', openModal);
  document.getElementById('btn-close-lang-modal').addEventListener('click', closeModal);
  document.getElementById('btn-apply-lang').addEventListener('click', () => {
    applySettings();
    closeModal();
    showToast(t('toastLangApplied'));
  });
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });

  // Live-update greeting when UI lang dropdown changes
  selUI.addEventListener('change', () => {
    langState.ui = selUI.value;
    const greetingEl = document.getElementById('kangtoa-greeting');
    if (greetingEl) greetingEl.textContent = t('kangToaGreeting');
  });

  // Quick presets
  document.querySelectorAll('.lang-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      if (preset === 'sunda-cv-en')  { langState.ui = 'su'; langState.cv = 'en'; langState.export = 'follow-cv'; }
      if (preset === 'id-cv-en')     { langState.ui = 'id'; langState.cv = 'en'; langState.export = 'follow-cv'; }
      if (preset === 'full-sunda')   { langState.ui = 'su'; langState.cv = 'su'; langState.export = 'follow-ui'; }
      if (preset === 'full-id')      { langState.ui = 'id'; langState.cv = 'id'; langState.export = 'follow-cv'; }
      // Sync dropdowns
      selUI.value  = langState.ui;
      selCV.value  = langState.cv;
      selExp.value = langState.export;
      // Update greeting
      const greetingEl = document.getElementById('kangtoa-greeting');
      if (greetingEl) greetingEl.textContent = t('kangToaGreeting');
    });
  });
}

/* ════════════════════════════════════════════
   17. INIT
════════════════════════════════════════════ */
function init() {
  // Load persisted CV data
  loadFromStorage();
  // Load persisted language settings
  loadLangState();

  // Apply UI translations (before render so labels are correct)
  applyUITranslations();

  // Add language badge to header button
  const langBtnSpan = document.querySelector('#btn-lang-settings span[data-i18n="langBtn"]');
  if (langBtnSpan && langBtnSpan.parentElement) {
    const badge = document.createElement('span');
    badge.className = 'lang-badge';
    const badgeMap = { en: 'EN', id: 'ID', su: 'SU' };
    badge.textContent = badgeMap[langState.ui] || 'EN';
    langBtnSpan.parentElement.appendChild(badge);
  }

  // Populate editor fields
  populateEditor();

  // Render CV preview
  renderCVPreview();

  // Bind all event listeners
  bindTabSystem();
  bindEditorEvents();
  bindHeaderControls();
  bindAIExtractor();
  bindAITailoring();
  bindExportButtons();
  bindLangModal();

  // Initial CV scale
  scaleCVForScreen();
  window.addEventListener('resize', scaleCVForScreen);

  console.info('DudungToa SmartCV initialized ✓');
}

// Boot
document.addEventListener('DOMContentLoaded', init);
