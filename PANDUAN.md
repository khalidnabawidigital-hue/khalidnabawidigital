# Panduan Guru

## Menambah materi bab baru

Contoh: mengisi **TLJ Kelas XI, Bab 5 (Topologi Jaringan)**. Semua bisa dilakukan langsung di github.com, tanpa aplikasi tambahan.

### 1. Salin template

1. Buka [`template/bab-baru.html`](template/bab-baru.html), klik ikon **Copy raw file**.
2. Kembali ke halaman utama repo, klik **Add file → Create new file**.
3. Di kotak nama file, ketik: `kelas/tlj11/bab5.html`
4. Tempel (paste) isi template tadi.

Nama file dan foldernya yang menentukan kelas dan nomor bab, jadi harus tepat:

| Kelas | Folder | File data |
|---|---|---|
| Informatika VII | `kelas/tik7/` | `data/tik7.js` |
| Informatika VIII | `kelas/tik8/` | `data/tik8.js` |
| Informatika IX | `kelas/tik9/` | `data/tik9.js` |
| TLJ XI | `kelas/tlj11/` | `data/tlj11.js` |
| ASJ XI | `kelas/asj11/` | `data/asj11.js` |
| TLJ XII | `kelas/tlj12/` | `data/tlj12.js` |

Bab gabungan memakai nomor pertama. Contoh: Bab "7 & 8" ASJ menjadi `bab7.html`.

### 2. Tulis materinya

Ubah isi di antara `MULAI ISI MATERI` dan `AKHIR ISI MATERI`. Template sudah berisi contoh catatan, tabel, kode, kartu, gambar, video, dan kuis. Hapus yang tidak dipakai.

Judul bab, menu, tombol pindah bab, mode gelap, dan footer muncul otomatis. Untuk soal kuis, cukup isi `data-jawaban="b"` dengan huruf kunci jawabannya.

Klik **Commit changes** untuk menyimpan.

### 3. Aktifkan babnya

1. Buka `data/tlj11.js`, klik ikon pensil.
2. Cari bab 5, ubah `tersedia: false` menjadi `tersedia: true`.
3. Klik **Commit changes**.

Selesai. Dalam 1–2 menit tombol "Segera hadir" di roadmap berubah menjadi "Buka materi".

## Mengubah roadmap

Semua teks roadmap satu kelas ada di file datanya, misalnya `data/tlj11.js`. Untuk menambah bab yang belum ada di daftar, salin satu blok bab lalu ganti isinya:

```js
    {
      no: 19,
      judul: "Judul Bab",
      ikon: "fa-book",
      semester: 2,
      tersedia: false,
      materi: ["Topik 1", "Topik 2"],
      praktik: "Kegiatan praktik"
    },
```

Jangan lupa koma di antara blok. Nama ikon bisa dicari di <https://fontawesome.com/search?ic=free>.

## Mengubah nama guru, tahun ajaran, atau menambah kelas

Buka `data/kelas.js`. Untuk menambah kelas baru, misalnya ASJ XII dengan id `asj12`:

1. Tambah satu baris di daftar `KELAS`.
2. Salin salah satu file data menjadi `data/asj12.js`, lalu ganti `DATA_KELAS["..."]` menjadi `DATA_KELAS["asj12"]` dan sesuaikan isinya.
3. Salin `kelas/tlj11/index.html` menjadi `kelas/asj12/index.html` tanpa diubah.

## Mengubah desain semua kelas

Warna dan huruf diatur di bagian atas `assets/css/master.css` (`:root` untuk mode terang, `html.dark` untuk mode gelap). Sekali ubah, semua kelas ikut berubah.

File `gaya.css` di tiap folder kelas hanya menyesuaikan halaman materi lama dengan desain master. Bab baru dari template tidak memerlukannya.

## Kalau ada yang tidak muncul

- **Kotak merah di atas halaman:** file data salah ketik, biasanya kurang koma atau tanda kutip.
- **Roadmap masih "Segera hadir":** `tersedia` belum `true`, atau halaman perlu dimuat ulang dengan Ctrl+F5.
- **Halaman 404:** nama file tidak sesuai. Gunakan huruf kecil tanpa spasi, contoh `bab5.html`.
