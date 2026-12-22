# Media Pembelajaran Bintang Raudloh

Satu website untuk enam kelas: Informatika VII, VIII, IX, TLJ XI, ASJ XI, dan TLJ XII. Setiap kelas memakai desain, menu, dan cara kerja yang sama.

**Ingin menambah materi? Baca [PANDUAN.md](PANDUAN.md).**

## Struktur

```
index.html              halaman depan: pilih kelas
belum-tersedia.html     tampil otomatis untuk bab yang belum diisi
data/kelas.js           identitas sekolah, guru, dan daftar kelas
data/pengumuman.js      pengumuman per kelas
data/<kelas>.js         isi roadmap satu kelas
kelas/<kelas>/babN.html materi tiap bab
template/bab-baru.html  contoh untuk membuat bab baru
assets/css/master.css   desain bersama
assets/js/master.js     menu, roadmap, progres, dan kuis
assets/js/penilaian.js  kirim nilai dan tugas ke guru
layanan/Kode.gs         penerima nilai dan tugas (Google Apps Script)
assets/js/tema.js       mode terang/gelap
```

Website ini statis, tanpa proses build. Koneksi internet dibutuhkan untuk memuat font, ikon, dan pustaka halaman materi.

## Menerbitkan lewat GitHub Pages

**Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.**

## Asal materi

Digabung dari `tik_biro7`, `tik_biro8`, `tik_biro9`, `tlj_kelas11`, `asj_kelas11`, dan `tlj_kelas12`. Isi materi dan kuis tidak diubah.

Progres siswa tersimpan di browser masing-masing perangkat. Nilai dan tugas hanya dikirim ke Google Drive guru saat siswa menekan tombol kirim.

Guru pengampu: **Khalid Nabawi, S.Kom.**
