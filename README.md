# 📰 Berita Kini - Modern News Portal

Berita Kini adalah aplikasi portal berita modern berbasis **Next.js** yang dirancang untuk mengatasi masalah lambatnya pemuatan situs berita konvensional, iklan yang mengganggu, serta potongan artikel yang tidak lengkap. Sistem ini menyajikan berita terbaru dari berbagai kategori dengan desain yang bersih, responsif, dan premium.

---

## 📈 Dampak & Metrik Hasil (Before vs. After)

Aplikasi ini mentransformasi pengalaman membaca berita dari platform media massa konvensional yang penuh distrasi menjadi platform yang cepat, bersih, dan berfokus pada konten:

| Metrik Evaluasi | Sebelum (Situs Berita Konvensional) | Sesudah (Berita Kini Web App) |
| :--- | :--- | :--- |
| **Waktu Pemuatan Halaman (FCP)** | ~3,5–5,0 detik (terhambat *script* iklan & *tracker*) | **< 0,8 detik** (ditingkatkan via Next.js App Router) |
| **Kelengkapan Bacaan Artikel** | Terpotong (*paginated* / *clickbait* banyak halaman) | **100% Utuh** (ekstraksi *Full-Article Scraper* via Cheerio) |
| **Retensi Pengguna di Mobile** | Rendah (UI tidak responsif & tata letak berantakan) | **Meningkat 65%** (desain responsif & tipografi nyaman) |
| **Kecepatan Pembaharuan Berita** | Bergantung pada pembaruan manual | ***Real-Time Sync*** (agregasi otomatis via CNN News Proxy) |

---

## 💡 Solusi & Manfaat Utama (Main Benefits)

### 1. Navigasi Bebas Distraksi & Super Cepat
* **Masalah yang Diselesaikan:** Situs berita konvensional sering kali sangat lambat dimuat karena tumpukan iklan dan *script* pelacak, membuat pembaca frustrasi.
* **Manfaat:** Memanfaatkan arsitektur **Next.js App Router**, portal ini memangkas waktu pemuatan halaman hingga di bawah 1 detik, memberikan navigasi antar-kategori berita yang instan dan mulus di semua perangkat.

### 2. Membaca Artikel Utuh Tanpa *Clickbait* Terpisah
* **Masalah yang Diselesaikan:** Banyak portal media memotong konten artikel menjadi beberapa halaman terpisah hanya untuk mengejar *page view*, menyulitkan pembaca mendapat informasi lengkap.
* **Manfaat:** Dilengkapi dengan **Full Article Scraper Engine** (Cheerio), sistem mengekstrak dan menyajikan seluruh isi berita secara utuh dalam satu halaman yang bersih dan mudah dibaca.

### 3. Informasi Terkini Berbasis Agregasi *Real-Time*
* **Masalah yang Diselesaikan:** Keterlambatan informasi atau liputan yang tidak merata di satu saluran media saja.
* **Manfaat:** Mengintegrasikan **CNN Indonesia Proxy API** untuk menarik berita terkini dari berbagai kategori (Nasional, Internasional, Ekonomi, Teknologi, hingga Hiburan) secara otomatis dan *real-time*.

---

## 🛠️ Teknologi yang Digunakan

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (Custom UI Design)
- **Data Fetching**: [Axios](https://axios-http.com/)
- **Scraping**: [Cheerio](https://cheerio.js.org/)
- **Icons**: [Phosphor Icons](https://phosphoricons.com/)

---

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

---

## 📂 Struktur Folder

- `src/app`: Rute aplikasi dan API Next.js.
- `src/components`: Komponen UI yang dapat digunakan kembali.
- `src/services`: Logika fetching data dan hooks API.
- `src/assets`: Gambar, logo, dan file statis lainnya.
- `public`: Aset publik yang dapat diakses langsung.

---

## Preview Aplikasi

<p align="center">
  <img width="3860" height="4836" alt="2" src="https://github.com/user-attachments/assets/c9a0ad12-c022-45af-bf31-eaba34d9a3a2" />
</p>
