# Panduan Deploy & Setup Kemanain (PWA + Google Sheets Cloud)

Ikuti 4 langkah berurutan di bawah ini agar aplikasi **Kemanain** aktif di layar utama HP dengan ikon kustom dan tersinkronisasi otomatis ke Google Sheets pribadimu.

## Langkah 1: Siapkan Database Cloud di Google Sheets (3 menit)
1. Buka [sheets.new](https://sheets.new) di browser laptop/PC untuk membuat spreadsheet baru, lalu beri nama **Kemanain Cloud DB**.
2. Di menu atas Google Sheets, klik **Ekstensi (Extensions)** -> **Apps Script**.
3. Hapus seluruh kode bawaan (`function myFunction() {}`), lalu salin dan tempel seluruh isi file `apps-script/Code.gs` dari paket ini.
4. Klik ikon **Simpan (Save)** (Ctrl+S).
5. Klik tombol biru **Terapkan (Deploy)** di kanan atas -> pilih **Deployment baru (New deployment)**.
6. Klik ikon gerigi di samping *Pilih jenis* -> pilih **Aplikasi web (Web app)**.
7. Atur dua pilihan berikut dengan tepat:
   - **Jalankan sebagai (Execute as):** `Saya (Me)`
   - **Yang memiliki akses (Who has access):** `Siapa saja (Anyone)`
8. Klik **Terapkan (Deploy)**. Jika muncul peringatan izin Google, klik **Izinkan akses (Authorize access)** -> pilih akun Google kamu -> klik **Lanjutan (Advanced)** -> klik **Buka ... (tidak aman)** -> **Izinkan (Allow)**.
9. Salin **URL Aplikasi web** yang berakhiran `/exec`. Simpan URL ini untuk Langkah 3.

> **Catatan:** Jangan khawatir memilih "Siapa saja" pada akses Web App karena URL `/exec` tersebut acak dan panjang, dan hanya kamu yang menyimpannya di HP/laptop. Untuk keamanan ekstra di HP, aktifkan fitur **Kunci PIN 4 Digit** di tab Pengaturan Kemanain.

## Langkah 2: Upload Folder PWA Gratis ke Hosting HTTPS (1 menit)
Agar HP bisa memasang ikon kustom Kemanain dalam mode layar penuh, unggah isi folder `kemanain-pwa` (`index.html`, `manifest.json`, `sw.js`, dan folder `icons/`) ke salah satu layanan gratis berikut:

- **Cara Tercepat — Netlify Drop:**
  1. Ekstrak file `kemanain-pwa.zip`.
  2. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
  3. Tarik dan lepas (*drag & drop*) folder `kemanain-pwa` ke kotak upload.
  4. Dalam beberapa detik kamu langsung dapat alamat HTTPS (mis. `https://kemanain-kamu.netlify.app`). Buat akun Netlify gratis agar link tidak kedaluwarsa setelah 24 jam.
- **Alternatif Permanen — GitHub Pages:**
  1. Buat repositori baru di GitHub (mis. `kemanain`).
  2. Upload `index.html`, `manifest.json`, `sw.js`, dan folder `icons/`.
  3. Buka **Settings -> Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

## Langkah 3: Hubungkan Kemanain ke Google Sheets
1. Buka link HTTPS Kemanain dari Langkah 2 di browser HP dan/atau laptop.
2. Masuk ke tab **Lainnya** (ikon paling kanan di menu bawah) -> bagian **Sinkronisasi Cloud (Google Sheets)**.
3. Tempel URL `/exec` dari Langkah 1 ke kolom **URL Web App Apps Script**, lalu klik **Simpan & Tes Koneksi**.
4. Aktifkan sakelar **Auto-Sync ke Cloud** agar setiap transaksi baru langsung tercatat otomatis ke tab `Transactions` di Google Sheets kamu.
5. Jika kamu ingin memulai dari data kosong, klik **Mulai dari Nol (Hapus Data Demo)** di bagian bawah tab Pengaturan, lalu tekan **Kirim ke Cloud**.

## Langkah 4: Pasang Ikon Kemanain ke Layar Utama HP
- **Android (Chrome):**
  1. Buka link Kemanain di Chrome.
  2. Ketuk ikon titik tiga (`⋮`) di kanan atas -> pilih **Instal aplikasi** (*Install app*) atau **Tambahkan ke layar utama**.
  3. Konfirmasi **Instal**. Ikon dompet lucu Kemanain langsung muncul di layar utama dan terbuka layar penuh tanpa bar browser.
- **iPhone / iPad (Safari):**
  1. Buka link Kemanain di Safari.
  2. Ketuk tombol **Bagikan (Share)** di bagian bawah layar.
  3. Gulir ke bawah dan pilih **Tambahkan ke Layar Utama (Add to Home Screen)** -> ketuk **Tambah (Add)**.

## Format Input Cepat yang Didukung
- **Pengeluaran:** `kopi 25k gopay`, `pentol 10rb tunai`, `bensin 50.000 bca`
- **Pemasukan (awali `+` atau kata `gaji`/`masuk`):** `+gaji 5jt bca`, `+freelance 750k seabank`
- **Transfer antar rekening:** `topup gopay 100k dari bca`, `transfer bca ke tunai 200k`
- **Input suara:** Ketuk ikon mikrofon di sebelah kolom input lalu ucapkan transaksinya.
