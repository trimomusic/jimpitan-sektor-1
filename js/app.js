function jimpitanApp() {
    return {
        // State
        activeTab: 'transaksi',
        currentUser: null,
        openLoginModal: false,
        openAddTransaksi: false,
        openAddWarga: false,
        openAddPetugas: false,
        openManageUsers: false,
        searchWarga: '',
        notification: { show: false, message: '' },

        // Data
        transaksi: [],
        wargaList: [],
        petugasList: [],
        users: [],

        // Form Data
        loginForm: { email: '', password: '' },
        newTrans: { tanggal: '', keterangan: '', jenis: 'Masuk', jumlah: '' },
        newWarga: { rumah: '', nama: '', status: 'Lunas', total: '' },
        newPetugas: { hari: '', wilayah: '', nama: '' },
        newUser: { email: '', nama: '', password: '', role: 'Petugas' },

        // Initialize App
        initApp() {
            this.loadFromLocalStorage();
            this.checkLogin();
            this.setupReminders();
        },

        // Load from Local Storage
        loadFromLocalStorage() {
            const stored = localStorage.getItem('jimpitan_user');
            if (stored) {
                this.currentUser = JSON.parse(stored);
            }
            this.transaksi = JSON.parse(localStorage.getItem('jimpitan_transaksi')) || this.getDefaultTransaksi();
            this.wargaList = JSON.parse(localStorage.getItem('jimpitan_warga')) || this.getDefaultWarga();
            this.petugasList = JSON.parse(localStorage.getItem('jimpitan_petugas')) || this.getDefaultPetugas();
            this.users = JSON.parse(localStorage.getItem('jimpitan_users')) || this.getDefaultUsers();
        },

        getDefaultTransaksi() {
            return [\n                { id: 1, tanggal: '2026-07-20', keterangan: 'Jimpitan Warga Minggu ke-3', jenis: 'Masuk', jumlah: 175000 },\n                { id: 2, tanggal: '2026-07-22', keterangan: 'Perbaikan Lampu Jalan RT 02', jenis: 'Keluar', jumlah: 50000 },\n                { id: 3, tanggal: '2026-07-27', keterangan: 'Jimpitan Warga Minggu ke-4', jenis: 'Masuk', jumlah: 190000 }\n            ];\n        },

        getDefaultWarga() {
            return [\n                { id: 1, rumah: 'Blok A-01', nama: 'Bapak Budi', status: 'Lunas', total: 45000 },\n                { id: 2, rumah: 'Blok A-02', nama: 'Bapak Joko', status: 'Belum', total: 30000 },\n                { id: 3, rumah: 'Blok B-05', nama: 'Ibu Siti', status: 'Lunas', total: 50000 },\n                { id: 4, rumah: 'Blok C-10', nama: 'Bapak Ahmad', status: 'Lunas', total: 40000 }\n            ];\n        },

        getDefaultPetugas() {
            return [\n                { id: 1, hari: 'Senin - Selasa', wilayah: 'Blok A (RT 01)', nama: 'Bapak Hendra & Bapak Yanto' },\n                { id: 2, hari: 'Rabu - Kamis', wilayah: 'Blok B (RT 02)', nama: 'Bapak Rudi & Bapak Dedi' },\n                { id: 3, hari: 'Jumat - Minggu', wilayah: 'Blok C (RT 03)', nama: 'Bapak Slamet & Bapak Eko' }\n            ];\n        },

        getDefaultUsers() {
            return [\n                { id: 1, email: 'admin@jimpitan.com', nama: 'Admin Sektor 1', password: '1234', role: 'Admin' },\n                { id: 2, email: 'petugas@jimpitan.com', nama: 'Petugas 1', password: '1234', role: 'Petugas' }\n            ];\n        },

        // Authentication
        login() {
            const user = this.users.find(u => u.email === this.loginForm.email && u.password === this.loginForm.password);
            if (user) {
                this.currentUser = user;
                localStorage.setItem('jimpitan_user', JSON.stringify(user));
                this.openLoginModal = false;
                this.loginForm = { email: '', password: '' };
                this.showNotification('✅ Login berhasil!');\n            } else {
                alert('❌ Email atau password salah!');
            }
        },

        logout() {
            this.currentUser = null;
            localStorage.removeItem('jimpitan_user');
            this.showNotification('👋 Logout berhasil!');
        },

        checkLogin() {
            // Auto-login for demo
            if (!this.currentUser && this.users.length > 0) {
                this.currentUser = this.users[0];
                localStorage.setItem('jimpitan_user', JSON.stringify(this.users[0]));
            }
        },

        // Transaksi
        addTransaksi() {
            if (!this.newTrans.tanggal || !this.newTrans.keterangan || !this.newTrans.jumlah) {
                alert('⚠️ Semua kolom wajib diisi!');
                return;
            }
            this.transaksi.unshift({
                id: Date.now(),
                tanggal: this.newTrans.tanggal,
                keterangan: this.newTrans.keterangan,
                jenis: this.newTrans.jenis,
                jumlah: parseInt(this.newTrans.jumlah)
            });
            this.saveToLocalStorage();
            this.openAddTransaksi = false;
            this.newTrans = { tanggal: '', keterangan: '', jenis: 'Masuk', jumlah: '' };
            this.showNotification('✅ Transaksi berhasil ditambahkan!');
        },

        deleteTransaksi(id) {
            if (confirm('⚠️ Yakin ingin menghapus transaksi ini?')) {
                this.transaksi = this.transaksi.filter(t => t.id !== id);
                this.saveToLocalStorage();
                this.showNotification('🗑️ Transaksi berhasil dihapus!');
            }
        },

        // Warga
        addWarga() {
            if (!this.newWarga.rumah || !this.newWarga.nama || !this.newWarga.total) {
                alert('⚠️ Semua kolom wajib diisi!');
                return;
            }
            this.wargaList.push({
                id: Date.now(),
                rumah: this.newWarga.rumah,
                nama: this.newWarga.nama,
                status: this.newWarga.status,
                total: parseInt(this.newWarga.total)
            });
            this.saveToLocalStorage();
            this.openAddWarga = false;
            this.newWarga = { rumah: '', nama: '', status: 'Lunas', total: '' };
            this.showNotification('✅ Warga berhasil ditambahkan!');
        },

        editWarga(warga) {
            const name = prompt('✏️ Edit nama warga:', warga.nama);
            if (name && name.trim()) {
                warga.nama = name;
                this.saveToLocalStorage();
                this.showNotification('✅ Warga berhasil diperbarui!');
            }
        },

        deleteWarga(id) {
            if (confirm('⚠️ Yakin ingin menghapus warga ini?')) {
                this.wargaList = this.wargaList.filter(w => w.id !== id);
                this.saveToLocalStorage();
                this.showNotification('🗑️ Warga berhasil dihapus!');
            }
        },

        // Petugas
        addPetugas() {
            if (!this.newPetugas.hari || !this.newPetugas.wilayah || !this.newPetugas.nama) {
                alert('⚠️ Semua kolom wajib diisi!');
                return;
            }
            this.petugasList.push({
                id: Date.now(),
                hari: this.newPetugas.hari,
                wilayah: this.newPetugas.wilayah,
                nama: this.newPetugas.nama
            });
            this.saveToLocalStorage();
            this.openAddPetugas = false;
            this.newPetugas = { hari: '', wilayah: '', nama: '' };
            this.showNotification('✅ Jadwal petugas berhasil ditambahkan!');
        },

        deletePetugas(id) {
            if (confirm('⚠️ Yakin ingin menghapus jadwal ini?')) {
                this.petugasList = this.petugasList.filter(p => p.id !== id);
                this.saveToLocalStorage();
                this.showNotification('🗑️ Jadwal berhasil dihapus!');
            }
        },

        // User Management
        addUser() {
            if (!this.newUser.email || !this.newUser.nama || !this.newUser.password) {
                alert('⚠️ Semua kolom wajib diisi!');
                return;
            }
            if (this.users.find(u => u.email === this.newUser.email)) {
                alert('⚠️ Email sudah terdaftar!');
                return;
            }
            this.users.push({
                id: Date.now(),
                email: this.newUser.email,
                nama: this.newUser.nama,
                password: this.newUser.password,
                role: this.newUser.role
            });
            this.saveToLocalStorage();
            this.newUser = { email: '', nama: '', password: '', role: 'Petugas' };
            this.showNotification('✅ User berhasil ditambahkan!');
        },

        deleteUser(id) {
            if (confirm('⚠️ Yakin ingin menghapus user ini?')) {
                this.users = this.users.filter(u => u.id !== id);
                this.saveToLocalStorage();
                this.showNotification('🗑️ User berhasil dihapus!');
            }
        },

        // Calculations
        totalPemasukan() {
            return this.transaksi
                .filter(t => t.jenis === 'Masuk')
                .reduce((acc, curr) => acc + parseInt(curr.jumlah || 0), 0);
        },

        totalPengeluaran() {
            return this.transaksi
                .filter(t => t.jenis === 'Keluar')
                .reduce((acc, curr) => acc + parseInt(curr.jumlah || 0), 0);
        },

        totalKas() {
            return this.totalPemasukan() - this.totalPengeluaran();
        },

        // Format Rupiah
        formatRupiah(angka) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);
        },

        // Filtered Warga
        get filteredWarga() {
            if (!this.searchWarga) return this.wargaList;
            return this.wargaList.filter(w =>
                w.nama.toLowerCase().includes(this.searchWarga.toLowerCase()) ||
                w.rumah.toLowerCase().includes(this.searchWarga.toLowerCase())
            );
        },

        // Export Excel - Transaksi
        exportTransaksiExcel() {
            const data = this.transaksi.map(t => ({
                'Tanggal': new Date(t.tanggal).toLocaleDateString('id-ID'),
                'Keterangan': t.keterangan,
                'Jenis': t.jenis,
                'Jumlah': t.jumlah
            }));
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Transaksi');
            XLSX.writeFile(wb, `Laporan_Kas_${new Date().toISOString().split('T')[0]}.xlsx`);
            this.showNotification('📊 File Excel berhasil diunduh!');
        },

        // Export Excel - Warga
        exportWargaExcel() {
            const data = this.wargaList.map(w => ({
                'No Rumah': w.rumah,
                'Nama KK': w.nama,
                'Status': w.status,
                'Total Kontribusi': w.total
            }));
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Daftar Warga');
            XLSX.writeFile(wb, `Daftar_Warga_${new Date().toISOString().split('T')[0]}.xlsx`);
            this.showNotification('📊 File Excel berhasil diunduh!');
        },

        // Export PDF - Transaksi
        exportTransaksiPDF() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const pageHeight = doc.internal.pageSize.getHeight();
            const pageWidth = doc.internal.pageSize.getWidth();
            let yPosition = 20;

            // Header
            doc.setFontSize(16);
            doc.text('Laporan Arus Kas Jimpitan Sektor 1', pageWidth / 2, yPosition, { align: 'center' });
            yPosition += 10;

            doc.setFontSize(10);
            doc.text(`Tanggal: ${new Date().toLocaleDateString('id-ID')}`, 20, yPosition);
            yPosition += 7;

            // Summary
            doc.setFontSize(11);
            doc.setFont(null, 'bold');
            doc.text(`Total Kas: ${this.formatRupiah(this.totalKas())}`, 20, yPosition);
            doc.text(`Pemasukan: ${this.formatRupiah(this.totalPemasukan())}`, 20, yPosition + 7);
            doc.text(`Pengeluaran: ${this.formatRupiah(this.totalPengeluaran())}`, 20, yPosition + 14);
            yPosition += 25;

            // Table Header
            doc.setFont(null, 'bold');
            doc.setFontSize(9);
            doc.text('Tanggal', 20, yPosition);
            doc.text('Keterangan', 50, yPosition);
            doc.text('Jenis', 130, yPosition);
            doc.text('Jumlah', 160, yPosition, { align: 'right' });
            yPosition += 7;

            // Table Content
            doc.setFont(null, 'normal');
            this.transaksi.forEach(t => {
                if (yPosition > 270) {
                    doc.addPage();
                    yPosition = 20;
                }
                const date = new Date(t.tanggal).toLocaleDateString('id-ID');
                doc.text(date, 20, yPosition);
                doc.text(t.keterangan.substring(0, 35), 50, yPosition);
                doc.text(t.jenis, 130, yPosition);
                doc.text(this.formatRupiah(t.jumlah), 160, yPosition, { align: 'right' });
                yPosition += 7;
            });

            doc.save(`Laporan_Kas_${new Date().toISOString().split('T')[0]}.pdf`);
            this.showNotification('📄 File PDF berhasil diunduh!');
        },

        // Print Struk
        printStruk(transaksi) {
            const printWindow = window.open('', '', 'width=400,height=600');
            const date = new Date(transaksi.tanggal).toLocaleDateString('id-ID');
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Struk Transaksi</title>
                    <style>
                        body {
                            font-family: 'Courier New', monospace;
                            padding: 20px;
                            text-align: center;
                            max-width: 400px;
                            margin: 0 auto;
                        }
                        .header {
                            font-weight: bold;
                            margin-bottom: 20px;
                            border-bottom: 2px dashed #000;
                            padding-bottom: 10px;
                        }
                        .header h3 { margin: 0; }
                        .header p { margin: 5px 0; }
                        .item {
                            text-align: left;
                            margin: 10px 0;
                            line-height: 1.8;
                        }
                        .item strong { display: inline-block; width: 120px; }
                        .footer {
                            border-top: 2px dashed #000;
                            padding-top: 10px;
                            margin-top: 20px;
                            font-size: 12px;
                        }
                        .jumlah { font-size: 18px; font-weight: bold; color: #16a34a; }
                    </style>
                </head>
                <body>
                    <div class=\"header\">
                        <h3>🏘️ JIMPITAN SEKTOR 1</h3>
                        <p>Sistem Manajemen Kas Warga</p>
                    </div>
                    <div class=\"item\">
                        <strong>Tanggal:</strong> ${date}<br>
                        <strong>Waktu:</strong> ${new Date().toLocaleTimeString('id-ID')}<br>
                        <strong>Keterangan:</strong> ${transaksi.keterangan}<br>
                        <strong>Jenis:</strong> ${transaksi.jenis}<br>
                    </div>
                    <div class=\"jumlah\">💰 ${this.formatRupiah(transaksi.jumlah)}</div>\n                    <div class=\"footer\">\n                        <p>✅ Terima kasih atas partisipasi Anda</p>\n                        <p>Transparansi untuk warga yang lebih baik</p>\n                    </div>\n                </body>\n                </html>\n            `);\n            printWindow.document.close();\n            setTimeout(() => printWindow.print(), 250);\n        },\n\n        // Backup Data\n        backupData() {\n            const backup = {\n                transaksi: this.transaksi,\n                warga: this.wargaList,\n                petugas: this.petugasList,\n                users: this.users,\n                backup_date: new Date().toISOString()\n            };\n            const dataStr = JSON.stringify(backup, null, 2);\n            const dataBlob = new Blob([dataStr], { type: 'application/json' });\n            const url = URL.createObjectURL(dataBlob);\n            const link = document.createElement('a');\n            link.href = url;\n            link.download = `backup_jimpitan_${new Date().toISOString().split('T')[0]}.json`;\n            link.click();\n            URL.revokeObjectURL(url);\n            this.showNotification('💾 Backup data berhasil dibuat!');\n        },\n\n        // Sync to Cloud (Demo)\n        syncToCloud() {\n            this.backupData();\n            this.showNotification('☁️ Data berhasil disinkronisasi!');\n        },\n\n        // Notifications & Reminders\n        showNotification(message) {\n            this.notification = { show: true, message };\n            setTimeout(() => this.notification.show = false, 3000);\n        },\n\n        setupReminders() {\n            setInterval(() => {\n                const belumLunas = this.wargaList.filter(w => w.status === 'Belum').length;\n                if (belumLunas > 0 && Math.random() > 0.9) {\n                    console.log(`⏰ Reminder: ${belumLunas} warga belum melunasi jimpitan minggu ini`);\n                }\n            }, 300000); // Check every 5 minutes\n        },\n\n        // Local Storage\n        saveToLocalStorage() {\n            localStorage.setItem('jimpitan_transaksi', JSON.stringify(this.transaksi));\n            localStorage.setItem('jimpitan_warga', JSON.stringify(this.wargaList));\n            localStorage.setItem('jimpitan_petugas', JSON.stringify(this.petugasList));\n            localStorage.setItem('jimpitan_users', JSON.stringify(this.users));\n        }\n    };\n}\n