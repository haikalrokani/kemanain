<p align="center">
  <img src="https://haikalrokani.github.io/kemanain/icons/icon-192.png" alt="Ikon Kemanain" width="140" />
</p>

<h1 align="center">Kemanain 💸</h1>

<p align="center">
  <strong>Catat pengeluaran secepat nge-chat — biar akhir bulan nggak cuma melongo nanya: <em>"duitku kemanain aja?!"</em></strong>
</p>

<p align="center">
  <a href="https://haikalrokani.github.io/kemanain/">
    <img src="https://img.shields.io/badge/Buka_Web_App_PWA-0f766e?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Buka Web App PWA" />
  </a>
  <a href="https://github.com/haikalrokani/kemanain/releases/latest/download/Kemanain.apk">
    <img src="https://img.shields.io/badge/Unduh_Kemanain.apk-10b981?style=for-the-badge&logo=android&logoColor=white" alt="Unduh Kemanain.apk" />
  </a>
  <a href="https://docs.google.com/spreadsheets/d/1r_dfhSa6pxDCgaFnWvthd9F9UHul2CgTGmqfDUj6igQ/copy">
    <img src="https://img.shields.io/badge/Template_Google_Sheets-059669?style=for-the-badge&logo=googlesheets&logoColor=white" alt="Salin Template Google Sheets" />
  </a>
</p>

<p align="center">
  Gratis 100% · Tanpa Iklan · Tanpa Langganan · Data Tersimpan Pribadi di Perangkatmu / Google Sheets Sendiri
</p>

## Kenapa Kemanain?

Kebanyakan orang niat nyatet keuangan cuma tahan 3 hari karena form-nya kepanjangan—baru isi nominal, kategori, tanggal, dan rekening, keburu lupa tadi beli apa.

Di **Kemanain**, kamu tinggal ketik satu baris santai seperti kirim chat:

```text
kopi 25k gopay
```

Tekan **Catat**, beres. Nominal, rekening, kategori, sisa saldo, sampai batas jajan harian langsung terhitung otomatis.

## Fitur Utama

- **Input Secepat Chat + Suara:** Ketik satu baris (`kopi 25k gopay`, `+gaji 5jt bca`, `topup gopay 100k dari bca`) atau cukup tekan ikon mikrofon dan ucapkan transaksinya.
- **Auto-Learn Kategori:** Ketik jajan baru seperti `pentol 10rb tunai`? Pilih kategorinya sekali, besok-besok Kemanain sudah hafal sendiri.
- **Laporan & Grafik Bulanan Interaktif:** Navigasi antar-bulan lengkap dengan **Donut Chart Kategori** (klik irisan grafik untuk langsung filter daftar), **Bar Chart Pemasukan vs Pengeluaran 6 Bulan**, dan **Line Chart Laju Pengeluaran Harian**.
- **Kalender Heatmap Bulanan:** Lihat sekilas di kalender tanggal mana dompet paling bocor dan tanggal mana yang berhasil *no-spend day*.
- **Safe-to-Spend Harian:** Menghitung otomatis berapa rupiah yang masih aman kamu belanjakan hari ini sampai gajian berikutnya.
- **Paket Lengkap Keuangan Pribadi:** Kelola banyak rekening/e-wallet, batas budget per kategori, tagihan rutin terjadwal (*Planned Payments*), target tabungan, hingga catatan hutang dan piutang.
- **Privasi Terjaga:** Ada tombol mata untuk **blur seluruh saldo** saat dibuka di tempat umum, **Dark Mode**, dan **Kunci PIN 4 Digit**.

## Contekan Format Ketikan Cepat

| Mau Catat Apa? | Contoh Ketikan | Hasil Otomatis |
| :--- | :--- | :--- |
| Pengeluaran biasa | `kopi 25k gopay` | `-Rp25.000`, GoPay, kategori Makan & Minum |
| Pengeluaran kata baru | `pentol 10rb tunai` | Muncul modal pilih kategori sekali, berikutnya otomatis |
| Pemasukan | `+gaji 5jt bca` | `+Rp5.000.000`, BCA, kategori Pemasukan |
| Transfer antar-rekening | `topup gopay 100k dari bca` | BCA berkurang `Rp100.000`, GoPay bertambah `Rp100.000` |
| Malas ngetik | Ketuk ikon mikrofon | Ucapkan transaksi, teks langsung masuk ke parser |

## Cara Pakai (Pilih yang Paling Nyaman)

### 1. Pakai Langsung & Pasang di Layar Utama (Android, iPhone, Laptop)
1. Buka **[https://haikalrokani.github.io/kemanain/](https://haikalrokani.github.io/kemanain/)**.
2. **Android (Chrome):** Ketuk ikon titik tiga (`⋮`) di kanan atas → **Instal aplikasi** → **Instal**.
3. **iPhone / iPad (Safari):** Ketuk tombol **Bagikan (Share)** → **Tambahkan ke Layar Utama** → **Tambah**.

Ikon dompet Kemanain langsung muncul di layar utama dan terbuka layar penuh tanpa bilah browser.

### 2. Pasang File `Kemanain.apk` (Khusus Android)
1. Unduh langsung dari **[GitHub Releases (Kemanain.apk)](https://github.com/haikalrokani/kemanain/releases/latest/download/Kemanain.apk)** — tidak perlu akun GitHub.
2. Buka file `.apk` di HP Android, izinkan *Instal aplikasi tidak dikenal* (*Install unknown apps*) sekali, lalu ketuk **Instal**.

## Sinkronisasi Cloud ke Google Sheets Pribadi (Opsional)

Secara bawaan, semua catatan langsung tersimpan aman di HP masing-masing (data antar-pengguna tidak akan pernah tercampur). Kalau ingin datamu tersinkron otomatis ke Google Sheets biar bisa dibuka dari HP dan laptop sekaligus, ikuti 3 langkah cepat ini (tidak perlu copy-paste kode):

1. Klik **[Salin Template Google Sheets Kemanain](https://docs.google.com/spreadsheets/d/1r_dfhSa6pxDCgaFnWvthd9F9UHul2CgTGmqfDUj6igQ/copy)** lalu tekan **Buat salinan (Make a copy)** — spreadsheet kosong beserta skrip `Code.gs` otomatis tersalin ke Google Drive milikmu.
2. Di spreadsheet hasil salinan, klik menu **Ekstensi → Apps Script** → tombol biru **Terapkan (Deploy) → Deployment baru → Aplikasi web**.
   - **Jalankan sebagai:** `Saya (Me)`
   - **Yang memiliki akses:** `Siapa saja (Anyone)`
   - Klik **Terapkan**, izinkan akses Google, lalu salin URL yang berakhiran `/exec`.
3. Buka aplikasi **Kemanain** → tab **Lainnya** (ikon paling kanan) → bagian **Sinkronisasi Cloud (Google Sheets)** → tempel URL `/exec` → klik **Simpan URL** → centang **Auto-sync setiap ada perubahan** → klik **Kirim ke Cloud**.

*(Untuk membuka data yang sama di perangkat kedua, cukup tempel URL `/exec` yang sama lalu klik **Ambil dari Cloud**).*

## Struktur Repositori

- `index.html` — Aplikasi web utama Kemanain (mulai dalam kondisi bersih `Rp0`)
- `manifest.json` & `sw.js` — Konfigurasi PWA & Service Worker (`kemanain-v2`)
- `icons/` — Aset ikon kustom Kemanain (`192×192`, `512×512`, `apple-touch-icon`)
- `apps-script/Code.gs` — Skrip backend sinkronisasi Google Sheets
- `.github/workflows/build-apk.yml` — Workflow otomatis untuk membangun dan menerbitkan `Kemanain.apk` ke GitHub Releases setiap ada pembaruan
