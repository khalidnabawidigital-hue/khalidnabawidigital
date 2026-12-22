/**
 * Penerima nilai kuis dan tugas dari website pembelajaran.
 * Dipasang sebagai Aplikasi Web Google Apps Script (lihat PANDUAN.md).
 * Nilai masuk ke spreadsheet, berkas tugas masuk ke folder Drive milik guru.
 */
const ID_SHEET = 'ISI_ID_SPREADSHEET';
const ID_FOLDER_TUGAS = 'ISI_ID_FOLDER_TUGAS';

const MAKS_BERKAS = 10 * 1024 * 1024; // 10 MB
const JENIS_BERKAS = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', pdf: 'application/pdf', txt: 'text/plain',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  zip: 'application/zip', pkt: 'application/octet-stream', sb3: 'application/octet-stream'
};

/** Jalankan SEKALI dari editor (tombol Run) untuk memberi izin dan memeriksa sambungan. */
function siapkan() {
  const buku = SpreadsheetApp.openById(ID_SHEET);
  ['Nilai', 'Tugas', 'Siswa', 'Pengaturan'].forEach(n => { if (!buku.getSheetByName(n)) throw new Error('Tab "' + n + '" tidak ada di spreadsheet'); });
  // Membuat lalu membuang satu berkas uji, supaya izin menulis ke Drive ikut diminta sekarang.
  DriveApp.getFolderById(ID_FOLDER_TUGAS).createFile('uji-sambungan.txt', 'ok').setTrashed(true);
  Logger.log('Siap. Lanjutkan ke Deploy > New deployment > Web app.');
}

function doGet() {
  return balas({ ok: true, pesan: 'Layanan penilaian aktif.' });
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const buku = SpreadsheetApp.openById(ID_SHEET);
    const kode = String(buku.getSheetByName('Pengaturan').getRange('B1').getValue()).trim().toLowerCase();
    if (kode && String(d.kode || '').trim().toLowerCase() !== kode) return balas({ ok: false, salahKode: true, pesan: 'Kode kelas salah. Tanyakan kode yang benar kepada guru.' });

    const daftar = daftarSiswa(buku);
    if (d.aksi === 'daftar') return balas({ ok: true, siswa: daftar });

    // Nama, rombel, dan nomor absen selalu diambil dari tab Siswa, bukan dari ketikan.
    const siswa = daftar.find(x => kunciNama(x.nama) === kunciNama(d.nama) && (!d.rombel || x.rombel === d.rombel));
    if (!siswa) return balas({ ok: false, pesan: 'Nama tidak ada di daftar siswa. Muat ulang halaman, lalu pilih namamu.' });
    const s = {
      id: String(d.id || ''), kelas: rapi(d.kelas, 40), rombel: siswa.rombel, absen: siswa.no, nama: siswa.nama, bab: rapi(d.bab, 60)
    };
    if (!/^[a-z0-9-]{8,60}$/i.test(s.id) || !s.kelas || !s.bab) throw new Error('Data tidak lengkap.');

    // Kiriman ulang yang sama (misalnya karena sinyal putus) tidak dicatat dua kali.
    const cache = CacheService.getScriptCache();
    if (cache.get(s.id)) return balas({ ok: true, pesan: 'Sudah diterima.' });

    if (d.aksi === 'nilai') simpanNilai(buku, s, d);
    else if (d.aksi === 'tugas') simpanTugas(buku, s, d);
    else throw new Error('Permintaan tidak dikenal.');
    cache.put(s.id, '1', 21600);
    return balas({ ok: true, pesan: 'Terkirim.' });
  } catch (err) {
    console.error(err);
    return balas({ ok: false, pesan: err.message || 'Gagal menyimpan.' });
  }
}

/** Isi tab Siswa: Kelas | Rombel | No | Nama. Edit di spreadsheet langsung berlaku di website. */
function daftarSiswa(buku) {
  return buku.getSheetByName('Siswa').getDataRange().getValues().slice(1)
    .map(r => ({ kelas: rapi(r[0], 5), rombel: rapi(r[1], 20), no: bulat(r[2], 1, 99), nama: rapi(r[3], 80) }))
    .filter(x => x.kelas && x.nama);
}

function simpanNilai(buku, s, d) {
  const total = bulat(d.total, 1, 200), benar = bulat(d.benar, 0, 200);
  if (total === '' || benar === '' || benar > total) throw new Error('Nilai tidak valid.');
  siapkanRekap(buku, s.kelas);
  buku.getSheetByName('Nilai').appendRow([new Date(), teks(s.kelas), teks(s.rombel), s.absen, teks(s.nama), teks(s.bab), Math.round(benar / total * 100), benar, total]);
}

function simpanTugas(buku, s, d) {
  const catatan = rapi(d.catatan, 500), tautan = String(d.tautan || '').trim();
  let hasil = '';
  if (d.berkas && d.berkas.isi) {
    const akhiran = (String(d.berkas.nama).match(/\.([a-z0-9]+)$/i) || [])[1];
    const mime = JENIS_BERKAS[String(akhiran).toLowerCase()];
    if (!mime) throw new Error('Jenis berkas tidak didukung. Pakai foto, PDF, Office, ZIP, PKT, atau SB3.');
    const isi = Utilities.base64Decode(d.berkas.isi);
    if (isi.length > MAKS_BERKAS) throw new Error('Berkas lebih dari 10 MB. Kecilkan dulu atau kirim tautan.');
    const nama = [s.rombel, s.absen, s.nama, String(d.berkas.nama).slice(-60)].filter(String).join(' - ').replace(/[\\\/:*?"<>|]/g, '_');
    const folder = subfolder([s.kelas, s.bab]);
    hasil = folder.createFile(Utilities.newBlob(isi, mime, nama)).getUrl();
  } else if (/^https:\/\/\S{4,480}$/.test(tautan)) hasil = tautan;
  else throw new Error('Pilih berkas atau isi tautan yang diawali https://');
  buku.getSheetByName('Tugas').appendRow([new Date(), teks(s.kelas), teks(s.rombel), s.absen, teks(s.nama), teks(s.bab), teks(hasil), teks(catatan)]);
}

/** Folder Kelas > Bab dibuat otomatis bila belum ada. */
function subfolder(daftar) {
  const kunci = LockService.getScriptLock();
  kunci.waitLock(25000);
  try {
    return daftar.reduce((induk, nama) => {
      const ada = induk.getFoldersByName(nama);
      return ada.hasNext() ? ada.next() : induk.createFolder(nama);
    }, DriveApp.getFolderById(ID_FOLDER_TUGAS));
  } finally { kunci.releaseLock(); }
}

/** Kelas baru otomatis mendapat tab rekap sendiri. */
function siapkanRekap(buku, kelas) {
  if (buku.getSheetByName(kelas)) return;
  const kunci = LockService.getScriptLock();
  kunci.waitLock(25000);
  try {
    if (buku.getSheetByName(kelas)) return;
    buku.insertSheet(kelas).getRange('A1').setFormula(
      '=IFERROR(QUERY(Nilai!A2:I;"select C,D,E,max(G) where B=\'' + kelas.replace(/['"]/g, '') + '\' group by C,D,E pivot F label C \'Rombel\', D \'Absen\', E \'Nama\'";0);"Belum ada nilai")');
  } finally { kunci.releaseLock(); }
}

/* ---- Bantuan ---- */
function rapi(v, maks) { return String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maks); }
function kunciNama(v) { return rapi(v, 80).toLowerCase(); }
function bulat(v, min, maks) { const n = Number(v); return v !== '' && v != null && Number.isInteger(n) && n >= min && n <= maks ? n : ''; }
// Tanda petik membuat sel selalu dibaca sebagai teks, bukan rumus atau tanggal.
function teks(v) { return v === '' ? '' : "'" + v; }
function balas(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
