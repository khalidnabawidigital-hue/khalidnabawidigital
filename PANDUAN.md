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

## Memasang pengumuman

Buka `data/pengumuman.js`, klik ikon pensil, lalu isi di antara `[` dan `]`:

```js
  {
    kelas: "tlj11",
    judul: "Praktik crimping kabel",
    isi: "Kumpulkan foto hasil crimping lewat tombol Kumpulkan tugas di Bab 4.",
    tenggat: "2027-01-15",
    tautan: "kelas/tlj11/bab4.html"
  },
```

- `kelas` berisi id kelas, beberapa kelas (`["tlj11", "asj11"]`), atau `"semua"`. Pengumuman untuk semua kelas juga tampil di halaman depan.
- `tenggat` dan `tautan` boleh dihapus. Setelah tenggat lewat, pengumuman hilang sendiri.
- Repo ini publik. Jangan menulis nama atau nilai siswa di pengumuman.

## Menerima nilai kuis dan tugas

Setelah kuis selesai, siswa menekan **Kirim ke guru** dan nilainya masuk ke Google Sheets. Tombol **Kumpulkan tugas** di tiap bab mengirim foto, dokumen, atau tautan ke Google Drive. Kedua tombol baru muncul setelah pemasangan ini:

1. Buka <https://script.google.com>, klik **New project**, hapus isi editor, lalu tempel kode dari `layanan/Kode.gs`.
2. Isi `ID_SHEET` dan `ID_FOLDER_TUGAS` di baris atas (ID adalah deretan huruf acak pada alamat spreadsheet dan folder), lalu simpan.
3. Pilih fungsi `siapkan`, klik **Run**, dan beri izin. Jika muncul "Google hasn't verified this app", klik **Advanced → Go to ...**. Peringatan itu muncul karena skripnya buatan sendiri.
4. Klik **Deploy → New deployment → Web app**. Isi **Execute as: Me** dan **Who has access: Anyone**, lalu klik **Deploy**.
5. Salin **Web app URL** (berakhiran `/exec`) ke `LAYANAN` di `data/kelas.js`:

```js
var LAYANAN = { url: "https://script.google.com/macros/s/.../exec" };
```

Spreadsheet memerlukan tab `Nilai`, `Tugas`, `Siswa`, dan `Pengaturan`. Sel `B1` di tab `Pengaturan` berisi **kode kelas** yang harus diketik siswa. Ganti kode itu kalau tersebar ke luar kelas.

- **Daftar nama siswa:** ada di tab `Siswa` (kolom Kelas, Rombel, No, Nama). Tambah, hapus, atau perbaiki nama di sana dan pilihan di website langsung ikut berubah. Jangan menaruh daftar nama di repo ini, karena repo ini publik.
- **Instruksi tugas:** teks di jendela tugas diambil dari `praktik` di `data/<kelas>.js`. Untuk instruksi khusus, tambahkan `tugas: "..."` pada bab itu.
- **Mengubah `Kode.gs`:** simpan, lalu **Deploy → Manage deployments → Edit → New version**. Alamatnya tetap sama.
- **Nilai ini untuk latihan.** Siswa yang paham kode bisa melihat kunci jawaban atau mengirim nilai palsu. Pakai Google Form atau CBT untuk ulangan resmi.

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

## Alat interaktif siap pakai

Tambahkan `<div class="kb-alat" data-alat="biner"></div>` di isi materi, lalu `<script src="../../assets/js/alat.js"></script>` tepat sebelum baris `master.js`. Pilihannya: `biner`, `caesar`, `statistik`, `robot`, `privasi`, `tuts` (contoh di Bab 4–9 kelas VII), `phishing`, `rute`, `pivot`, `lukis`, `hoaks`, `hitung` (contoh di Bab 5–9 kelas VIII), `elemen`, `konverter`, `kuadrat`, `parity`, `ancaman`, `kekuatan`, `lampu`, `sensor`, `garis` (contoh di Bab 1, 7, 8, dan 9 kelas IX), `topologi`, `subnet`, `mac`, `kanal` (contoh di Bab 5, 7, 9, dan 12 TLJ kelas XI), `izin` (Bab 6 ASJ kelas XI), serta `ospf`, `pat`, `bandwidth`, `isp`, dan `redaman` (contoh di Bab 6, 7, 12, 13, dan 15 kelas XII).

Empat alat lain isinya bisa Anda tulis sendiri di halaman: `terminal` (latihan perintah), `urutan` (menyusun langkah), `kategori` (memilih jawaban), dan `firewall` (mengurutkan aturan, contoh di Bab 10 kelas XII). Contoh `urutan`:

```html
<div class="kb-alat" data-alat="urutan"><script type="application/json">
{ "judul": "Susun proses DORA", "isi": ["Discover", "Offer", "Request", "Acknowledge"] }
</script></div>
```

Tulis `isi` dalam urutan yang benar; halaman akan mengacaknya. Untuk `terminal` dan `kategori`, salin contoh dari Bab 14 TLJ kelas XI lalu ganti isinya.

## Kalau ada yang tidak muncul

- **Kotak merah di atas halaman:** file data salah ketik, biasanya kurang koma atau tanda kutip.
- **Roadmap masih "Segera hadir":** `tersedia` belum `true`, atau halaman perlu dimuat ulang dengan Ctrl+F5.
- **Halaman 404:** nama file tidak sesuai. Gunakan huruf kecil tanpa spasi, contoh `bab5.html`.
