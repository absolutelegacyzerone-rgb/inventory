# Inventory Bar · Sukiyaki Rin Ciputra World

Aplikasi laporan inventory bar, stok daging, waste, dan jobdesk griller.
Dibuat oleh **Iksan Maulana**.

## Fitur
- Dashboard: ringkasan hari ini, perbandingan daging vs hari sebelumnya, kelengkapan laporan, grafik 7 hari
- Laporan teks untuk WhatsApp dan kolase foto (download / bagikan langsung)
- Foto dengan keterangan tanggal & jam di bawah foto
- Simpan otomatis (IndexedDB), data hari ini dimuat otomatis saat dibuka
- Backup / pulihkan data + pengingat backup tiap 7 hari
- Rekap Excel (.xlsx) per rentang tanggal
- Bisa dipasang di layar utama HP dan dibuka tanpa internet (PWA)

## Pasang di GitHub Pages
1. Upload semua file di folder ini ke repo (index.html, manifest.json, sw.js, icon-192.png, icon-512.png, .nojekyll)
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save
3. Buka `https://<username>.github.io/<nama-repo>/`

## Update
Ganti file `index.html` di repo (Add file → Upload files). Versi baru terpakai otomatis saat HP online.
Data di HP tidak terhapus karena update.

## Catatan versi 16 (perbaikan hasil audit)
- Ganti tanggal tidak lagi menimpa laporan lain: ada konfirmasi, laporan dipindah (bukan diduplikasi), tanggal kosong ditolak.
- Ganti shift (atau tap shift yang sama) tidak lagi menghapus centang tugas tanpa konfirmasi; foto bertanda tugas tidak hilang dari kolase.
- Foto yang gagal dibaca (mis. HEIC) menampilkan pesan, tidak lagi menggantung. Zona waktu cap foto otomatis (WIB/WITA/WIT).
- Data lama/backup dinormalisasi; restore divalidasi dan meminta konfirmasi jika menimpa; backup memakai satu transaksi.
- Perintah suara "nasi 500" kini dikenali. Tanggal otomatis maju saat hari berganti (laporan lama tersimpan dulu).
- Semua input di-escape / disanitasi (nama petugas, outlet, judul tugas, isi backup).
- Dashboard lebih ringan (riwayat di-cache tanpa foto), autosave dilewati jika tidak ada perubahan.
- Service worker tidak menyimpan respons error dan melewati cache HTTP. Tema terang/gelap tersimpan.
- "+ Tugas" kini dimulai belum dicentang.
- Tombol 📷 kini langsung membuka kamera belakang (capture); galeri jadi tombol terpisah 🖼 (Inventory/Waste/Jobdesk).

## Catatan versi 17
- Bagikan gambar & Unduh jauh lebih cepat: gambar disiapkan di latar belakang (JPEG) begitu kolase selesai, jadi saat tombol ditekan langsung jalan. Berkas hasil kini berformat .jpg.
- Tombol WhatsApp menampilkan pilihan: WhatsApp (utama, di atas) atau WhatsApp Business, plus opsi salin teks.
- Tampilan utama bergradasi ungu-biru; tombol aksi memakai warna berbeda (oranye, hijau WhatsApp, pink, aqua untuk yang aktif) agar tidak menyatu dengan latar.
