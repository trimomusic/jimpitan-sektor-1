# 🚀 Setup Guide - Jimpitan Sektor 1

## Quick Start (5 Menit)

### 1. Akses Website
Buka di browser:
```
https://trimomusic.github.io/jimpitan-sektor-1/
```

### 2. Login
Gunakan akun demo:
- **Email:** `admin@jimpitan.com`
- **Password:** `1234`

### 3. Mulai Gunakan
- Lihat Dashboard
- Tambah Transaksi
- Export Laporan
- Done! ✅

---

## Instalasi Lokal (Development)

### Requirements
- Browser modern (Chrome, Firefox, Safari, Edge)
- Git (opsional)
- Python 3 atau Node.js (untuk local server)

### Step-by-Step

#### Via Git Clone
```bash
# Clone repository
git clone https://github.com/trimomusic/jimpitan-sektor-1.git

# Masuk folder
cd jimpitan-sektor-1

# Start server (Python 3)
python -m http.server 8000

# Atau gunakan Node.js
npx http-server

# Buka di browser
open http://localhost:8000
```

#### Via Download
1. Buka https://github.com/trimomusic/jimpitan-sektor-1
2. Klik tombol **Code** → **Download ZIP**
3. Extract file ZIP
4. Buka file `index.html` di browser

---

## Struktur Folder

```
jimpitan-sektor-1/
├── index.html              # File HTML utama
├── js/
│   └── app.js             # Logika aplikasi Alpine.js
├── README.md              # Dokumentasi utama
├── SETUP.md               # File ini
├── package.json           # Info project
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Pages CI/CD
└── .gitignore             # Git exclusion
```

---

## Fitur & Penggunaan

### 1️⃣ Dashboard
- Total Kas Saat Ini
- Total Pemasukan
- Total Pengeluaran
- Jumlah Warga Lunas

### 2️⃣ Riwayat Kas
**Fitur:**
- ➕ Tambah transaksi (Admin)
- 🖨️ Print struk
- 📊 Export Excel
- 📄 Export PDF
- 🗑️ Hapus (Admin)

**Contoh Data:**
```
2026-07-20 | Jimpitan Minggu ke-3 | Masuk | Rp 175.000
2026-07-22 | Perbaikan Lampu | Keluar | Rp 50.000
```

### 3️⃣ Daftar Warga
**Fitur:**
- 🔍 Cari warga
- ➕ Tambah (Admin)
- ✏️ Edit (Admin)
- 🗑️ Hapus (Admin)
- 📊 Export Excel

**Status:**
- ✅ Lunas (Sudah bayar)
- ⏳ Belum (Belum bayar)

### 4️⃣ Jadwal Petugas
**Fitur:**
- Lihat jadwal per hari
- ➕ Tambah (Admin)
- 🗑️ Hapus (Admin)

**Contoh:**
```
Senin - Selasa    | Blok A (RT 01) | Bapak Hendra & Yanto
Rabu - Kamis      | Blok B (RT 02) | Bapak Rudi & Dedi
Jumat - Minggu    | Blok C (RT 03) | Bapak Slamet & Eko
```

### 5️⃣ Pengaturan Admin
- 👥 Kelola User (Add/Remove)
- 💾 Backup Data (Download JSON)
- 🔄 Sinkronisasi (Sync ke Cloud)

---

## User Management

### Default Users

| Email | Password | Role | Akses |
|-------|----------|------|-------|
| admin@jimpitan.com | 1234 | Admin | Penuh |
| petugas@jimpitan.com | 1234 | Petugas | Baca + Edit |

### Tambah User (Admin)

1. Klik tab **Pengaturan Admin**
2. Klik **Kelola User**
3. Scroll ke **Tambah User Baru**
4. Isi:
   - Email
   - Nama
   - Password
   - Role (Admin/Petugas/Warga)
5. Klik **Tambah User**

### Hapus User (Admin)
1. Buka **Kelola User**
2. Klik ikon 🗑️ pada user
3. Confirm penghapusan

---

## Data Management

### Backup Data

**Cara Backup:**
1. Admin → Pengaturan Admin
2. Klik tombol **Backup Sekarang**
3. File `backup_jimpitan_YYYY-MM-DD.json` akan download

**File Backup Berisi:**
```json
{
  "transaksi": [...],
  "warga": [...],
  "petugas": [...],
  "users": [...],
  "backup_date": "2026-07-27T..."
}
```

### Restore Data

Saat ini restore manual. Untuk restore otomatis:
1. Hubungi developer
2. Setup Firebase untuk restore otomatis

---

## Export Laporan

### Export Excel

**Laporan Transaksi:**
1. Tab **Riwayat Kas**
2. Klik tombol **Excel**
3. File `Laporan_Kas_YYYY-MM-DD.xlsx` akan download

**Daftar Warga:**
1. Tab **Daftar Warga**
2. Klik tombol **Excel**
3. File `Daftar_Warga_YYYY-MM-DD.xlsx` akan download

### Export PDF

1. Tab **Riwayat Kas**
2. Klik tombol **PDF**
3. File `Laporan_Kas_YYYY-MM-DD.pdf` akan download

### Print Struk

1. Tab **Riwayat Kas**
2. Cari transaksi yang ingin diprint
3. Klik ikon 🖨️
4. Window print akan terbuka
5. Klik **Print** atau save as PDF

---

## Troubleshooting

### ❌ "Data Hilang"
**Penyebab:** Browser cache dihapus

**Solusi:**
- Data bisa di-restore dari file backup
- Gunakan fitur backup secara berkala
- Setup Firebase untuk persistent storage

### ❌ "Export tidak bekerja"
**Penyebab:** Browser tidak support atau blocked

**Solusi:**
- Gunakan browser terbaru
- Disable extension yang block download
- Coba browser lain (Chrome, Firefox)

### ❌ "Login gagal"
**Penyebab:** Email/password salah

**Solusi:**
- Double-check email & password
- Password case-sensitive
- Cek user sudah terdaftar
- Refresh browser

### ❌ "Website lambat"
**Penyebab:** Banyak data atau browser old

**Solusi:**
- Gunakan browser terbaru
- Bersihkan browser cache
- Backup data lama kemudian hapus
- Setup Firebase untuk performa lebih baik

---

## Customization

### Ubah Nama Sektor
Edit di `index.html`:
```html
<h1 class="text-lg font-bold">Jimpitan Sektor 1</h1>
<!-- Ubah "Sektor 1" menjadi nama Anda -->
```

### Ubah Warna Theme
Edit Tailwind colors di `index.html`:
```html
<!-- Ganti "emerald-700" dengan warna lain:
blue, red, green, purple, pink, dll -->
```

### Ubah Data Default
Edit di `js/app.js`:
```javascript
getDefaultTransaksi() {
    return [
        // Edit data di sini
    ];
}
```

---

## Deploy ke Hosting Lain

### Vercel
```bash
npm install -g vercel
vercel
# Follow instructions
```

### Netlify
1. Drag & drop folder ke https://netlify.com
2. Done! ✅

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

---

## Integration dengan Firebase (Optional)

Untuk persistent cloud storage:

1. **Buat Firebase Project:**
   - Buka https://console.firebase.google.com
   - Create new project "jimpitan-sektor-1"
   - Enable Realtime Database

2. **Copy Config:**
   - Project Settings → Service Accounts
   - Copy config

3. **Setup js/config.js:**
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_KEY",
       authDomain: "YOUR_DOMAIN",
       databaseURL: "YOUR_URL",
       projectId: "YOUR_PROJECT",
       storageBucket: "YOUR_BUCKET",
       messagingSenderId: "YOUR_ID",
       appId: "YOUR_APP_ID"
   };
   ```

4. **Enable Sync:**
   Uncomment `syncToFirebase()` di app.js

---

## Support

**Punya pertanyaan?**
- Buka Issue: https://github.com/trimomusic/jimpitan-sektor-1/issues
- Diskusi: https://github.com/trimomusic/jimpitan-sektor-1/discussions

---

**Happy Using! 🎉**
