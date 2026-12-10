# Portofolio Asep Syahril Evandra

Website portofolio statis (HTML5, CSS3, Vanilla JavaScript). Tanpa backend dan tanpa proses build.

## Struktur
```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/        <- taruh profile.jpg di sini
│   ├── icons/
│   └── CV-Asep-Syahril-Evandra.pdf   <- taruh CV Anda (nama file harus sama)
├── vercel.json
└── README.md
```

## Yang perlu Anda ganti
1. **Foto profil**: simpan sebagai `assets/images/profile.jpg` (rasio 5:6, maksimal sekitar 200 KB). Sebelum ada foto, tampil inisial "ASE".
2. **CV**: simpan PDF di `assets/CV-Asep-Syahril-Evandra.pdf`. Tanpa file ini, tombol Download CV akan 404.
3. **Proyek, pengalaman, dan link GitHub**: edit bagian `DATA` di paling atas `js/script.js`. Item bertanda `placeholder: true` hanya contoh, jadi ganti atau hapus. Untuk gambar proyek, isi `image: 'assets/images/nama.jpg'`.
4. **Warna**: ubah variabel di `:root` pada `css/style.css`.

## Menjalankan di VS Code
1. Buka folder `portfolio` di VS Code.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html`, pilih **Open with Live Server**.

## Deploy ke Vercel (lewat GitHub)
1. Buat repository baru di GitHub, lalu unggah isi folder `portfolio`:
   ```
   git init
   git add .
   git commit -m "Portofolio pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
2. Buka [vercel.com](https://vercel.com), login dengan GitHub, klik **Add New > Project**.
3. Pilih repository `portfolio`. Framework Preset: **Other**. Biarkan Build Command dan Output Directory kosong.
4. Klik **Deploy**. Setiap `git push` berikutnya akan otomatis memperbarui situs.

## Catatan form kontak
Situs ini statis, jadi form tidak mengirim pesan ke server. Saat dikirim, form membuka aplikasi email pengunjung dengan pesan yang sudah terisi. Untuk pengiriman langsung, hubungkan Formspree, EmailJS, atau Web3Forms.

Ikon memakai Lucide dari CDN (unpkg) dan font dari Google Fonts, jadi butuh koneksi internet.
