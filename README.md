# 📰 Berita Kini - Modern News Portal

Berita Kini adalah aplikasi portal berita modern yang dibangun menggunakan **Next.js**. Aplikasi ini menyajikan berita terbaru dari berbagai kategori dengan desain yang bersih, responsif, dan premium.

![Berita Kini Screenshot](https://raw.githubusercontent.com/ammarrashiddd/daily-news-web/main/public/assets/logos/Standard%20Collection%2010%20Blue.svg) *<!-- Replace with actual screenshot if available -->*

## ✨ Fitur Utama

- 🚀 **Performa Tinggi**: Dibangun dengan Next.js App Router untuk kecepatan maksimal.
- 📱 **Desain Responsif**: Pengalaman pengguna yang mulus di perangkat mobile, tablet, maupun desktop.
- 🔍 **Berita Real-time**: Mengambil data langsung dari sumber terpercaya (CNN Indonesia Proxy).
- 📝 **Full Article Scraper**: Dilengkapi dengan engine scraping untuk mengambil konten artikel secara utuh.
- 🎨 **Aestetika Premium**: Menggunakan palet warna modern dan tipografi yang nyaman dibaca.
- 🗂️ **Kategori Lengkap**: Mulai dari Nasional, Internasional, Ekonomi, Teknologi, hingga Hiburan.

## 🛠️ Teknologi yang Digunakan

- **Framework**: [Next.js 15+](https://nextjs.org/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (Custom UI Design)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Scraping**: [Cheerio](https://cheerio.js.org/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

## 🚀 Memulai Pengembangan

### 1. Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 18 ke atas).

### 2. Instalasi
Clone repositori ini dan instal dependensinya:
```bash
git clone https://github.com/ammarrashiddd/daily-news-web.git
cd daily-news-web
npm install
```

### 3. Konfigurasi Environment
Buat file `.env` di akar proyek dan tambahkan variabel berikut:
```env
# API Eksternal (CNN News Proxy)
NEXT_PUBLIC_EXTERNAL_API_URL=https://berita-indo-api-next.vercel.app/api

# API Internal
NEXT_PUBLIC_INTERNAL_API_URL=/api
```

### 4. Menjalankan Server Pengembangan
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📂 Struktur Folder

- `src/app`: Rute aplikasi dan API Next.js.
- `src/components`: Komponen UI yang dapat digunakan kembali.
- `src/services`: Logika fetching data dan hooks API.
- `src/assets`: Gambar, logo, dan file statis lainnya.
- `public`: Aset publik yang dapat diakses langsung.

## 📄 Lisensi

Proyek ini dilisensikan di bawah MIT License.

---

Dibuat dengan ❤️ oleh [Ammar Rashid](https://github.com/ammarrashiddd)
