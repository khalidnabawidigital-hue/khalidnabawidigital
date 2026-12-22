/* Identitas situs dan daftar kelas. Urutan di sini = urutan di menu dan halaman depan. */
var IDENTITAS = {
  situs: "Media Pembelajaran Bintang Raudloh",
  sekolah: "Bintang Raudloh",
  guru: "Khalid Nabawi, S.Kom.",
  tahunAjaran: "2026/2027",
  deskripsi: "Materi, praktik, dan kuis Informatika, TLJ, dan ASJ dalam satu tempat. Pilih kelas untuk membuka roadmap satu tahun."
};

/* id = nama folder di kelas/ dan nama file di data/ */
var KELAS = [
  { id: "tik7",  nama: "Informatika Kelas VII",  mapel: "Informatika (TIK)",            jenjang: "SMP", ikon: "fa-compass" },
  { id: "tik8",  nama: "Informatika Kelas VIII", mapel: "Informatika (TIK)",            jenjang: "SMP", ikon: "fa-brain" },
  { id: "tik9",  nama: "Informatika Kelas IX",   mapel: "Informatika (TIK)",            jenjang: "SMP", ikon: "fa-robot" },
  { id: "tlj11", nama: "TLJ Kelas XI",           mapel: "Teknik Layanan Jaringan",      jenjang: "SMK", ikon: "fa-network-wired" },
  { id: "asj11", nama: "ASJ Kelas XI",           mapel: "Administrasi Sistem Jaringan", jenjang: "SMK", ikon: "fa-server" },
  { id: "tlj12", nama: "TLJ Kelas XII",          mapel: "Teknik Layanan Jaringan",      jenjang: "SMK", ikon: "fa-route" }
];

/* Alamat Aplikasi Web Google Apps Script penerima nilai dan tugas (berakhiran /exec).
   Kosong = tombol "Kirim ke guru" dan "Kumpulkan tugas" disembunyikan. Cara memasang: PANDUAN.md */
var LAYANAN = { url: "https://script.google.com/macros/s/AKfycbzWx_Z3xKO0BHP2_jHdqBR4Cqj_XzIPYxdJKS0CEboLcsGGr1Oi77KpSb-AP_9-vqEx/exec" };
