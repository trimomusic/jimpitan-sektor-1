# 🏘️ Jimpitan Sektor 1 - Sistem Manajemen Kas Komunitas

Aplikasi web transparan untuk mengelola kas jimpitan warga secara terukur dan akuntabel.

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Fitur Utama

✅ **Dashboard Real-time** - Statistik kas, pemasukan, pengeluaran, dan partisipasi warga  
✅ **Manajemen Transaksi** - Catat kas masuk/keluar dengan detail lengkap  
✅ **Daftar Partisipasi Warga** - Track status pembayaran dan kontribusi  
✅ **Jadwal Petugas** - Kelola jadwal pengumpulan kas per blok  
✅ **Export Laporan** - Unduh data dalam format PDF & Excel  
✅ **Print Struk** - Cetak struk transaksi langsung dari browser  
✅ **User Management** - Kelola admin, petugas, dan akses warga  
✅ **Notifikasi & Reminder** - Alert otomatis untuk warga belum lunas  
✅ **Backup Otomatis** - Unduh backup data dalam format JSON  
✅ **Database Online** - Siap integrasi Firebase/Supabase  

## 📋 Teknologi Stack

- **Frontend:** HTML5, Tailwind CSS, Alpine.js
- **Storage:** LocalStorage (Data tersimpan di browser)
- **Export:** jsPDF, SheetJS (Excel)
- **Hosting:** GitHub Pages (Gratis & Otomatis)
- **CDN:** Tailwind, Alpine.js, FontAwesome, SheetJS, jsPDF

## 🔧 Setup & Instalasi

### 1. Akses Website Live
```
https://trimomusic.github.io/jimpitan-sektor-1/
```

### 2. Login Demo
- **Email:** `admin@jimpitan.com`
- **Password:** `1234`

### 3. Buka Lokal (Development)
```bash
git clone https://github.com/trimomusic/jimpitan-sektor-1.git
cd jimpitan-sektor-1
python -m http.server 8000
# Buka http://localhost:8000
```

## 👤 Akun Demo

**Admin Account:**
- Email: `admin@jimpitan.com`
- Password: `1234`
- Role: Admin (Akses Penuh)

**Petugas Account:**
- Email: `petugas@jimpitan.com`
- Password: `1234`
- Role: Petugas (Baca + Edit)

## 📖 Panduan Singkat

| Fitur | Deskripsi |
|-------|-----------|
| 📊 **Dashboard** | Lihat ringkasan kas, pemasukan, pengeluaran, dan status warga |
| 💰 **Transaksi** | Tambah/hapus kas masuk-keluar, print struk, export laporan |
| 👥 **Daftar Warga** | Kelola data warga, track status pembayaran, search & filter |
| 📅 **Jadwal Petugas** | Lihat jadwal pengumpulan, kelola jadwal petugas |
| ⚙️ **Pengaturan Admin** | Kelola user, backup data, sinkronisasi |

## 📊 Export Format

**Excel Export:**
- Lembar "Transaksi" - Data arus kas lengkap
- Lembar "Daftar Warga" - Status partisipasi warga

**PDF Export:**
- Header dengan informasi sektor
- Summary total kas/pemasukan/pengeluaran
- Tabel detail semua transaksi

**JSON Backup:**
- Backup lengkap semua data (transaksi, warga, petugas, users)
- Format mudah di-restore atau di-import ke sistem lain

**Print Struk:**
- Struk transaksi dengan detail lengkap
- Langsung printable dari browser
- Format rapi dan profesional

## 🎨 Desain & UX

- ✨ Modern dan clean interface
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎯 Intuitive navigation
- 🌈 Color-coded status (green, amber, red)
- ⚡ Fast loading & smooth interactions

## 🔐 Keamanan Data

**Saat Ini (Demo):**
- Data tersimpan di LocalStorage browser
- Tidak ada enkripsi (cocok untuk demo/testing)
- Akses terbatas per perangkat

**Untuk Production:**
Gunakan Firebase dengan:
- Authentication system
- Encrypted database
- Real-time backup
- Access control

## 📚 Dokumentasi

- **README.md** (file ini) - Overview & quick start
- **SETUP.md** - Detailed setup & usage guide
- **GitHub Issues** - Untuk bug report & feature request

## 🚀 Deployment

Website sudah ter-deploy otomatis ke GitHub Pages:

**Live URL:** https://trimomusic.github.io/jimpitan-sektor-1/

Setiap push ke `main` branch akan auto-deploy dalam hitungan menit.

## 💡 Fitur Unggulan

### 1. Real-time Dashboard
Lihat total kas, pemasukan, pengeluaran, dan status warga dalam sekejap

### 2. Smart Search
Cari warga berdasarkan nama atau nomor rumah dengan instan

### 3. Flexible Export
Export ke PDF, Excel, atau JSON sesuai kebutuhan

### 4. Print-Ready Struk
Struk transaksi langsung bisa diprint dengan format rapi

### 5. User Role Management
Kelola 3 role: Admin (full access), Petugas (edit), Warga (view only)

### 6. Auto Backup
Download backup data kapan saja dalam format JSON

### 7. Mobile Friendly
Akses dari smartphone dengan performa optimal

### 8. No Server Needed
Bekerja offline setelah load pertama (LocalStorage)

## 📱 Browser Support

✅ Chrome (recommended)
✅ Firefox
✅ Safari
✅ Edge
⚠️ Internet Explorer (tidak didukung)

## 🔄 Data Storage

**Pilihan 1: LocalStorage (Default)**
- ✅ Sederhana, tidak perlu setup
- ⚠️ Data hilang jika cache dihapus
- ⚠️ Hanya 1 perangkat

**Pilihan 2: Firebase (Recommended untuk Production)**
- ✅ Data persisten di cloud
- ✅ Akses multi-device
- ✅ Real-time sync
- ✅ Auto backup
- ⚠️ Perlu Firebase setup

## 🛠️ Development

### Struktur File
```
jimpitan-sektor-1/
├── index.html          # Main HTML
├── js/
│   └── app.js         # Alpine.js logic
├── README.md          # Documentation
├── SETUP.md           # Setup guide
├── package.json       # Project info
└── .github/
    └── workflows/
        └── deploy.yml # Auto-deploy
```

### Edit & Customize
1. Edit HTML di `index.html`
2. Edit logic di `js/app.js`
3. Push ke GitHub
4. Auto-deploy dalam menit

### Local Development
```bash
# Clone
git clone https://github.com/trimomusic/jimpitan-sektor-1.git

# Go to folder
cd jimpitan-sektor-1

# Start server
python -m http.server 8000

# Open
open http://localhost:8000
```

## 📞 Support & Issues

**Punya masalah?**
- Buka Issue: https://github.com/trimomusic/jimpitan-sektor-1/issues
- Diskusi: https://github.com/trimomusic/jimpitan-sektor-1/discussions

**Mau berkontribusi?**
- Fork repository
- Buat branch feature
- Push changes
- Buat Pull Request

## 📝 Changelog

### v1.0.0 (2026-07-27)
- ✅ Initial release
- ✅ Dashboard dengan statistik lengkap
- ✅ Manajemen transaksi kas
- ✅ Daftar partisipasi warga
- ✅ Jadwal petugas
- ✅ Export PDF & Excel
- ✅ Print struk
- ✅ User management
- ✅ Backup data
- ✅ Notifikasi & reminder
- ✅ GitHub Pages auto-deploy

## 🔮 Roadmap v2.0

- 🔄 Firebase integration
- 📲 Mobile app (React Native)
- 📈 Advanced analytics
- 📧 Email notifications
- 📱 WhatsApp API
- 🗺️ Geolocation
- 💳 Payment integration
- 📊 Advanced reports

## 📄 License

MIT License - Bebas digunakan untuk personal & komersial

## 🙏 Credits

Built with ❤️ for Jimpitan Sektor 1

---

## ⭐ Quick Links

- 🌐 **Live Website:** https://trimomusic.github.io/jimpitan-sektor-1/
- 📚 **GitHub Repository:** https://github.com/trimomusic/jimpitan-sektor-1
- 📖 **Setup Guide:** https://github.com/trimomusic/jimpitan-sektor-1/blob/main/SETUP.md
- 🐛 **Report Issues:** https://github.com/trimomusic/jimpitan-sektor-1/issues

---

**© 2026 Jimpitan Warga Sektor 1**  
*Transparansi Keuangan Untuk Warga Yang Lebih Baik* 🏘️✨
