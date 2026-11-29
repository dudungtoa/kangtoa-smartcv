# DudungToa SmartCV

**Smart CV Builder & AI Tailoring Agent** dalam ekosistem **KangToaProject.cloud**, dirancang khusus membantu *fresh graduate* jenjang SMA/SMK sederajat maupun S1 menyusun, menyesuaikan, dan mengekspor CV secara cepat untuk melamar kerja atau beasiswa.

> Dibangun sebagai proyek Capstone pada program **Hacktiv8 x IBM SkillsBuild** menggunakan **IBM Bob** melalui pendekatan *3-Layer Prompt Engineering* dan iterasi terarah.

---

## Latar Belakang & Solusi
Banyak *fresh graduate* dengan pengalaman organisasi atau prestasi formal terbatas kesulitan menggali potensi diri dan menghabiskan terlalu banyak waktu menyusun ulang CV setiap kali menghadapi tenggat lamaran kerja atau beasiswa. **DudungToa SmartCV** menghadirkan solusi praktis berbasis web tanpa perlu instalasi *backend*:

- **AI Potential Extractor:** Mengubah deskripsi aktivitas harian, tugas sekolah/kuliah, atau pengalaman sederhana menjadi poin CV profesional siap pakai.
- **AI Tailoring Agent:** Menyesuaikan visibilitas bagian CV secara otomatis berdasarkan target tujuan (**Umum**, **Lamaran Kerja**, atau **Beasiswa**) disertai penjelasan rekomendasinya.
- **Independent Multi-Language & KangToa Persona:** Pengaturan terpisah untuk bahasa antarmuka/sapaan, bahasa hasil ekstrak/judul bagian CV, serta aturan bahasa ekspor (**Indonesia**, **English**, dan **Basa Sunda KangToa**) lengkap dengan empat *preset* sekali klik.
- **Live A4 Preview & Instant Export:** Pratinjau dokumen A4 secara langsung dengan fitur tampil/sembunyi tiap bagian CV, serta ekspor sekali klik ke **PDF** dan **JPG**.
- **Data Persistence & Portability:** Penyimpanan otomatis menggunakan `localStorage` serta fitur **Ekspor / Impor JSON** untuk pencadangan dan pemulihan data CV.
- **CV Completeness Insights:** Indikator skor kelengkapan profil dan visualisasi keseimbangan bagian CV menggunakan Chart.js.

---

## Teknologi yang Digunakan
- **Struktur & Tampilan:** Semantic HTML5, Tailwind CSS
- **Logika & Interaktivitas:** Vanilla JavaScript (ES6+)
- **Visualisasi & Ekspor:** Chart.js, html2pdf.js, html2canvas
- **AI Development Tool:** IBM Bob

---

## Struktur Proyek
```text
kangtoa-smartcv/
├── index.html      # Struktur antarmuka utama, modal pengaturan bahasa, dan pratinjau A4
├── style.css       # Kustomisasi gaya visual, tata letak responsif, dan aturan cetak A4
├── script.js       # Logika state management, AI Extractor, Tailoring Agent, i18n, dan ekspor
└── README.md       # Dokumentasi proyek
