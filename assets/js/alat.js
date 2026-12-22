/* alat.js — alat interaktif untuk halaman materi. Pakai: <div class="kb-alat" data-alat="biner"></div>
   Pilihan: biner, caesar, statistik, robot, privasi, tuts, phishing, rute, pivot, lukis, hoaks, hitung */
(function () {
  "use strict";
  var ALAT = {};

  ALAT.biner = function (el) {
    el.innerHTML = '<h3>Coba: sakelar bilangan biner</h3><p>Ketuk kotak untuk mengubah 0 menjadi 1. Bilangan desimalnya dihitung otomatis.</p><div class="kb-bit"></div><p role="status"></p><p class="tantang"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol">Tantangan baru</button></div>';
    var bit = [0, 0, 0, 0, 0, 0, 0, 0], kotak = el.querySelector(".kb-bit"), st = el.querySelector("[role=status]"), tt = el.querySelector(".tantang"), target;
    function nilai() { return parseInt(bit.join(""), 2); }
    function tampil() {
      var isi = bit.map(function (b, i) { return b ? Math.pow(2, 7 - i) : 0; }).filter(Boolean);
      kotak.querySelectorAll("button").forEach(function (b, i) { b.setAttribute("aria-pressed", !!bit[i]); b.firstChild.textContent = bit[i]; });
      st.textContent = bit.join("") + " = " + (isi.length > 1 ? isi.join(" + ") + " = " : "") + nilai();
      tt.textContent = nilai() === target ? "Tepat! " + target + " dalam biner adalah " + bit.join("") + "." : "Tantangan: buat bilangan " + target + ".";
    }
    bit.forEach(function (_, i) {
      var b = document.createElement("button"); b.type = "button"; b.innerHTML = "<b>0</b><small>" + Math.pow(2, 7 - i) + "</small>"; b.setAttribute("aria-label", "Bit bernilai " + Math.pow(2, 7 - i));
      b.onclick = function () { bit[i] = 1 - bit[i]; tampil(); }; kotak.appendChild(b);
    });
    function baru() { var t; do { t = 3 + Math.floor(Math.random() * 60); } while (t === target || t === nilai()); target = t; tampil(); }
    el.querySelector(".kb-tombol").onclick = baru; baru();
  };

  ALAT.caesar = function (el) {
    el.innerHTML = '<h3>Coba: mesin Caesar’s Cipher</h3><label for="cs-t">Pesan</label><textarea id="cs-t" rows="2" maxlength="200">SEKOLAH</textarea><label for="cs-g">Geser: <b>3</b> huruf</label><input id="cs-g" type="range" min="1" max="25" value="3"><label for="cs-m">Yang dilakukan</label><select id="cs-m"><option value="1">Enkripsi (mengunci pesan)</option><option value="-1">Dekripsi (membuka pesan)</option></select><p role="status"></p>';
    var t = el.querySelector("textarea"), g = el.querySelector("input"), m = el.querySelector("select"), st = el.querySelector("[role=status]");
    function hitung() {
      var k = +g.value * +m.value; el.querySelector("label b").textContent = g.value;
      st.textContent = "Hasil: " + t.value.toUpperCase().replace(/[A-Z]/g, function (h) { return String.fromCharCode((h.charCodeAt(0) - 65 + k + 26) % 26 + 65); });
    }
    [t, g, m].forEach(function (x) { x.oninput = hitung; }); hitung();
  };

  ALAT.statistik = function (el) {
    el.innerHTML = '<h3>Coba: hitung dan gambarkan data</h3><p>Satu baris berisi satu data dengan format <b>nama, angka</b>. Ubah isinya dan lihat hasilnya langsung berubah.</p><label for="st-d">Data jumlah buku yang dibaca</label><textarea id="st-d" rows="6">Ani, 3\nBudi, 7\nCitra, 6\nDodi, 7\nEka, 2\nFajar, 5</textarea><div class="kb-grafik" aria-hidden="true"></div><p role="status"></p>';
    var t = el.querySelector("textarea"), gr = el.querySelector(".kb-grafik"), st = el.querySelector("[role=status]");
    function f(n) { return n.toLocaleString("id-ID", { maximumFractionDigits: 2 }); }
    t.oninput = function () {
      var d = t.value.split("\n").map(function (b) { var m = b.match(/^(.*?)[,;:]\s*(\d+(?:\.\d+)?)\s*$/); return m && [m[1].trim(), +m[2]]; }).filter(Boolean).slice(0, 15);
      gr.textContent = "";
      if (!d.length) { st.textContent = "Belum ada data yang terbaca. Contoh: Ani, 3"; return; }
      var a = d.map(function (x) { return x[1]; }), maks = Math.max.apply(null, a), jml = a.reduce(function (x, y) { return x + y; }, 0);
      d.forEach(function (x) { var r = document.createElement("div"), n = document.createElement("span"), w = document.createElement("div"), i = document.createElement("i"), v = document.createElement("b"); n.textContent = x[0]; w.style.display = "block"; i.style.width = (maks ? x[1] / maks * 100 : 0) + "%"; v.textContent = f(x[1]); w.appendChild(i); r.append(n, w, v); gr.appendChild(r); });
      st.textContent = "COUNT = " + a.length + " · SUM = " + f(jml) + " · AVERAGE = " + f(jml / a.length) + " · MAX = " + f(maks) + " · MIN = " + f(Math.min.apply(null, a));
    };
    t.oninput();
  };

  ALAT.robot = function (el) {
    var LEVEL = [{ batu: ["1,3", "2,1"], a: [0, 4], b: [4, 0] }, { batu: ["1,4", "1,3", "3,1", "3,2", "3,0"], a: [0, 4], b: [4, 0] }, { batu: ["1,0", "1,1", "1,2", "3,4", "3,3", "3,2"], a: [0, 0], b: [4, 4] }];
    var ARAH = [["▲", 0, -1], ["▶", 1, 0], ["▼", 0, 1], ["◀", -1, 0]], lv = 0, prog = [], pos, hadap, jalan = false;
    el.innerHTML = '<h3>Coba: beri perintah ke robot</h3><p>Susun perintah dulu, lalu tekan Jalankan. Bawa robot (tanda panah) ke kotak berbintang tanpa menabrak batu.</p><div class="kb-papan" role="img"></div><div class="kb-tombol-baris"><button type="button" class="kb-tombol kb-tombol-sepi" data-p="M">Maju</button><button type="button" class="kb-tombol kb-tombol-sepi" data-p="L">Putar kiri</button><button type="button" class="kb-tombol kb-tombol-sepi" data-p="R">Putar kanan</button><button type="button" class="kb-tombol kb-tombol-sepi" data-h>Hapus satu</button></div><p class="prog"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-j>Jalankan</button><button type="button" class="kb-tombol kb-tombol-sepi" data-u>Kosongkan</button><button type="button" class="kb-tombol kb-tombol-sepi" data-l>Ganti peta</button></div><p role="status"></p>';
    var papan = el.querySelector(".kb-papan"), st = el.querySelector("[role=status]"), pr = el.querySelector(".prog"), NAMA = { M: "Maju", L: "Putar kiri", R: "Putar kanan" };
    function gambar() {
      var L = LEVEL[lv], h = "";
      for (var y = 0; y < 5; y++) for (var x = 0; x < 5; x++) {
        var r = pos[0] === x && pos[1] === y, b = L.batu.indexOf(x + "," + y) >= 0, t = L.b[0] === x && L.b[1] === y;
        h += '<span class="' + (r ? "p-robot" : b ? "p-batu" : t ? "p-tuju" : "") + '">' + (r ? ARAH[hadap][0] : b ? "■" : t ? "★" : "") + "</span>";
      }
      papan.innerHTML = h; papan.setAttribute("aria-label", "Robot di kolom " + (pos[0] + 1) + " baris " + (pos[1] + 1) + ", tujuan di kolom " + (L.b[0] + 1) + " baris " + (L.b[1] + 1));
      pr.textContent = "Program (" + prog.length + " perintah): " + (prog.map(function (p) { return NAMA[p]; }).join(" → ") || "masih kosong");
    }
    function awal() { pos = LEVEL[lv].a.slice(); hadap = 1; gambar(); }
    el.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { if (jalan || prog.length >= 30) return; prog.push(b.dataset.p); awal(); st.textContent = ""; }; });
    el.querySelector("[data-h]").onclick = function () { if (!jalan) { prog.pop(); awal(); } };
    el.querySelector("[data-u]").onclick = function () { if (!jalan) { prog = []; awal(); st.textContent = ""; } };
    el.querySelector("[data-l]").onclick = function () { if (!jalan) { lv = (lv + 1) % LEVEL.length; prog = []; awal(); st.textContent = "Peta " + (lv + 1) + " dari " + LEVEL.length; } };
    el.querySelector("[data-j]").onclick = function () {
      if (jalan) return; if (!prog.length) { st.textContent = "Susun perintahnya dulu."; return; }
      awal(); jalan = true; var i = 0;
      (function langkah() {
        if (i >= prog.length) { jalan = false; var B = LEVEL[lv].b; st.textContent = pos[0] === B[0] && pos[1] === B[1] ? "Berhasil dengan " + prog.length + " perintah! Adakah jalur lain?" : "Robot berhenti sebelum sampai tujuan. Perbaiki programnya (debugging)."; return; }
        var p = prog[i++];
        if (p === "L") hadap = (hadap + 3) % 4; else if (p === "R") hadap = (hadap + 1) % 4;
        else { var x = pos[0] + ARAH[hadap][1], y = pos[1] + ARAH[hadap][2]; if (x < 0 || y < 0 || x > 4 || y > 4 || LEVEL[lv].batu.indexOf(x + "," + y) >= 0) { jalan = false; st.textContent = "Robot menabrak pada perintah ke-" + i + ". Cek lagi langkah itu."; return; } pos = [x, y]; }
        gambar(); setTimeout(langkah, 350);
      })();
    };
    awal();
  };

  // Latihan memilih satu dari dua jawaban. Soal: [teks, 1 = pilihan pertama / 0 = pilihan kedua, penjelasan]
  function pilihDua(judul, ya, tidak, ulang, S) {
    return function (el) {
      var i = 0, skor = 0;
      el.innerHTML = '<h3>' + judul + '</h3><p class="soal"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-b="1">' + ya + '</button><button type="button" class="kb-tombol" data-b="0">' + tidak + '</button><button type="button" class="kb-tombol kb-tombol-sepi" data-n hidden>Berikutnya</button></div><p role="status"></p>';
      var q = el.querySelector(".soal"), st = el.querySelector("[role=status]"), n = el.querySelector("[data-n]"), P = el.querySelectorAll("[data-b]");
      function tampil() { q.innerHTML = "<b>" + (i + 1) + " dari " + S.length + ":</b> " + S[i][0]; st.textContent = ""; n.hidden = true; P.forEach(function (b) { b.hidden = false; }); }
      P.forEach(function (b) { b.onclick = function () { var ok = +b.dataset.b === S[i][1]; if (ok) skor++; st.textContent = (ok ? "Tepat. " : "Belum tepat. ") + S[i][2]; P.forEach(function (x) { x.hidden = true; }); n.hidden = false; n.textContent = i < S.length - 1 ? "Berikutnya" : "Lihat hasil"; n.focus(); }; });
      n.onclick = function () { if (i >= S.length) { i = skor = 0; tampil(); return; } i++; if (i < S.length) { tampil(); return; } q.textContent = "Kamu tepat " + skor + " dari " + S.length + "."; st.textContent = skor === S.length ? "Hebat, semuanya tepat." : ulang; n.textContent = "Ulangi"; };
      tampil();
    };
  }

  ALAT.privasi = pilihDua("Coba: boleh dibagikan atau tidak?", "Boleh dibagikan", "Jangan dibagikan", "Baca lagi bagian informasi pribadi, lalu coba ulang.", [["Foto kartu pelajar yang memuat nama, NIS, dan alamat", 0, "Kartu pelajar berisi data pribadi yang bisa dipakai orang lain untuk menyamar."], ["Hasil gambar buatanmu di pelajaran seni", 1, "Karya sendiri boleh dibagikan selama tidak memuat data pribadi."], ["Kode OTP yang masuk lewat SMS", 0, "OTP adalah kunci akun. Jangan diberikan kepada siapa pun, termasuk yang mengaku petugas."], ["Lokasi rumah secara langsung (live location) di status publik", 0, "Orang asing jadi tahu tempat tinggalmu dan kapan kamu berada di sana."], ["Rekomendasi buku yang kamu sukai", 1, "Informasi ini bermanfaat dan tidak membahayakan."], ["Foto teman yang sedang menangis, tanpa izinnya", 0, "Foto orang lain memerlukan izin, apalagi yang bisa mempermalukannya."], ["Kata sandi media sosial kepada sahabat", 0, "Kata sandi hanya untuk dirimu. Sahabat pun bisa tidak sengaja membocorkannya."], ["Pengumuman lomba dari akun resmi sekolah", 1, "Sumbernya resmi dan memang ditujukan untuk umum."]]);

  ALAT.phishing = pilihDua("Coba: aman atau phishing?", "Kemungkinan aman", "Curiga phishing", "Baca lagi ciri-ciri phishing, lalu coba ulang.", [
    ["SMS dari nomor tak dikenal: “Selamat! Anda menang HP. Klik bit.ly/hadiahku dalam 10 menit.”", 0, "Hadiah mendadak, batas waktu, dan tautan pendek adalah ciri phishing."],
    ["Wali kelas mengumumkan jadwal ujian di grup kelas resmi, tanpa meminta data apa pun.", 1, "Pengirim dikenal, salurannya resmi, dan tidak ada data yang diminta."],
    ["Halaman login yang tampak seperti bank, tetapi alamatnya https://bank-anda.login-aman.example", 0, "Nama domain sebenarnya login-aman.example. Tanda gembok hanya berarti koneksinya terenkripsi, bukan situsnya jujur."],
    ["Teman mengirim file “foto_kita.apk” dan memintamu memasangnya.", 0, "Foto tidak berbentuk .apk. File itu aplikasi yang bisa mencuri data. Akun temanmu mungkin dibajak."],
    ["Kamu sendiri meminta atur ulang kata sandi, lalu email dari layanan resmi datang beberapa detik kemudian.", 1, "Kamu yang memintanya. Tetap periksa alamat pengirim dan alamat situsnya."],
    ["Orang yang mengaku petugas menelepon dan meminta kode OTP untuk “membatalkan transaksi”.", 0, "Petugas resmi tidak meminta OTP. Tutup teleponnya dan hubungi nomor resmi."]
  ]);

  ALAT.hoaks = pilihDua("Coba: bagikan atau periksa dulu?", "Boleh dibagikan", "Periksa dulu", "Baca lagi langkah memvalidasi informasi, lalu coba ulang.", [
    ["“SEBARKAN! Besok semua sekolah libur!” Tidak ada sumbernya.", 0, "Tidak ada sumber dan ada ajakan menyebarkan. Cek pengumuman resmi sekolah."],
    ["Jadwal pendaftaran lomba di situs resmi penyelenggara, lengkap dengan tanggal dan kontak.", 1, "Sumbernya asli, tanggalnya jelas, dan bisa dikonfirmasi."],
    ["Foto banjir besar dengan keterangan “terjadi pagi ini”, dari akun tanpa identitas.", 0, "Foto bisa lama atau dari tempat lain. Lakukan pencarian gambar terbalik."],
    ["Video tokoh terkenal menawarkan uang gratis lewat tautan.", 0, "Video bisa dibuat dengan AI (deepfake). Periksa akun resmi tokoh tersebut."],
    ["Peringatan cuaca di situs resmi BMKG yang berlaku hari ini.", 1, "BMKG adalah lembaga resmi untuk informasi cuaca, dan waktunya masih berlaku."],
    ["Tangkapan layar judul berita tanpa tautan ke artikelnya.", 0, "Tangkapan layar mudah diedit. Cari artikel aslinya dan baca isinya."]
  ]);

  ALAT.rute = function (el) {
    var T = { H: [34, 100, "HP"], A: [130, 34, "A"], B: [130, 166, "B"], C: [250, 34, "C"], D: [250, 166, "D"], S: [346, 100, "Server"] };
    var J = [["H", "A", 2], ["H", "B", 4], ["A", "B", 1], ["A", "C", 6], ["A", "D", 5], ["B", "D", 3], ["C", "D", 1], ["C", "S", 2], ["D", "S", 6]], putus = false, jalur = ["H"];
    el.innerHTML = '<h3>Coba: jadilah router</h3><p>Angka pada garis adalah waktu tempuh. Pilih router satu per satu dari HP sampai Server dengan total waktu sekecil mungkin.</p><div class="gbr"></div><div class="kb-tombol-baris">' + ["A", "B", "C", "D", "S"].map(function (k) { return '<button type="button" class="kb-tombol kb-tombol-sepi" data-k="' + k + '">' + T[k][2] + "</button>"; }).join("") + '</div><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-u>Ulangi</button><button type="button" class="kb-tombol kb-tombol-sepi" data-x>Putuskan jalur C–D</button></div><p role="status"></p>';
    var st = el.querySelector("[role=status]");
    function biaya(a, b) { if (putus && "CD".indexOf(a) >= 0 && "CD".indexOf(b) >= 0) return 0; var j = J.find(function (x) { return x[0] === a && x[1] === b || x[0] === b && x[1] === a; }); return j ? j[2] : 0; }
    function total(p) { return p.slice(1).reduce(function (t, k, i) { return t + biaya(p[i], k); }, 0); }
    function terbaik(p) { var u = p[p.length - 1]; if (u === "S") return p; return Object.keys(T).filter(function (k) { return p.indexOf(k) < 0 && biaya(u, k); }).map(function (k) { return terbaik(p.concat(k)); }).filter(Boolean).sort(function (a, b) { return total(a) - total(b); })[0]; }
    function nama(p) { return p.map(function (k) { return T[k][2]; }).join(" → "); }
    function gambar() {
      var g = "";
      J.forEach(function (j) {
        var a = T[j[0]], b = T[j[1]], i = jalur.indexOf(j[0]), k = jalur.indexOf(j[1]), pakai = i >= 0 && k >= 0 && Math.abs(i - k) === 1, mati = !biaya(j[0], j[1]), f = j[0] === "A" && j[1] === "D" ? .35 : .5, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
        g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + (pakai ? "r-pakai" : mati ? "r-mati" : "") + '"/><circle cx="' + x + '" cy="' + y + '" r="11" class="r-bobot"/><text x="' + x + '" y="' + (y + 5) + '">' + (mati ? "×" : j[2]) + "</text>";
      });
      Object.keys(T).forEach(function (k) { var t = T[k]; g += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + (k === "S" ? 29 : 22) + '" class="r-titik' + (jalur.indexOf(k) >= 0 ? " r-pilih" : "") + '"/><text x="' + t[0] + '" y="' + (t[1] + 5) + '" class="' + (jalur.indexOf(k) >= 0 ? "r-putih" : "") + '">' + t[2] + "</text>"; });
      el.querySelector(".gbr").innerHTML = '<svg class="kb-rute" viewBox="0 0 380 200" role="img" aria-label="Peta jaringan dari HP ke Server melalui router A, B, C, dan D">' + g + "</svg>";
      var u = jalur[jalur.length - 1];
      el.querySelectorAll("[data-k]").forEach(function (b) { b.disabled = u === "S" || jalur.indexOf(b.dataset.k) >= 0 || !biaya(u, b.dataset.k); });
      var baik = terbaik(["H"]);
      st.textContent = u !== "S" ? nama(jalur) + " · waktu " + total(jalur) : total(jalur) === total(baik) ? "Rute tercepat! " + nama(jalur) + " = " + total(jalur) : "Sampai dengan waktu " + total(jalur) + ", tetapi ada rute yang waktunya " + total(baik) + ". Coba cari.";
    }
    el.querySelectorAll("[data-k]").forEach(function (b) { b.onclick = function () { jalur.push(b.dataset.k); gambar(); }; });
    el.querySelector("[data-u]").onclick = function () { jalur = ["H"]; gambar(); };
    el.querySelector("[data-x]").onclick = function () { putus = !putus; this.textContent = putus ? "Sambungkan C–D lagi" : "Putuskan jalur C–D"; jalur = ["H"]; gambar(); };
    gambar();
  };

  ALAT.pivot = function (el) {
    var D = [["Senin", "Roti", "Makanan", 10, 20000], ["Senin", "Teh", "Minuman", 8, 24000], ["Selasa", "Roti", "Makanan", 6, 12000], ["Selasa", "Susu", "Minuman", 5, 25000], ["Rabu", "Teh", "Minuman", 10, 30000], ["Rabu", "Nasi", "Makanan", 7, 56000], ["Kamis", "Roti", "Makanan", 12, 24000], ["Kamis", "Susu", "Minuman", 4, 20000]];
    el.innerHTML = '<h3>Coba: susun Pivot Table</h3><p>Data yang dipakai adalah tabel penjualan kantin di atas. Ubah pilihannya dan perhatikan ringkasannya.</p><label for="pv-b">Baris (Rows)</label><select id="pv-b"><option value="2">Kategori</option><option value="1">Barang</option><option value="0">Hari</option></select><label for="pv-n">Nilai (Values)</label><select id="pv-n"><option value="4">Jumlah Total (Rp)</option><option value="3">Jumlah barang terjual</option><option value="n">Banyak transaksi</option></select><label for="pv-f">Filter kategori</label><select id="pv-f"><option value="">Semua</option><option>Makanan</option><option>Minuman</option></select><div class="kb-grafik"></div><p role="status"></p><p class="rm"></p>';
    var b = el.querySelector("#pv-b"), n = el.querySelector("#pv-n"), f = el.querySelector("#pv-f");
    function hitung() {
      var h = {}, tot = 0;
      D.forEach(function (r) { if (f.value && r[2] !== f.value) return; var v = n.value === "n" ? 1 : r[+n.value]; h[r[+b.value]] = (h[r[+b.value]] || 0) + v; tot += v; });
      var k = Object.keys(h), m = Math.max.apply(null, k.map(function (x) { return h[x]; }));
      el.querySelector(".kb-grafik").innerHTML = k.map(function (x) { return "<div><span>" + x + '</span><div style="display:block"><i style="width:' + h[x] / m * 100 + '%"></i></div><b>' + h[x].toLocaleString("id-ID") + "</b></div>"; }).join("");
      el.querySelector("[role=status]").textContent = "Total keseluruhan: " + tot.toLocaleString("id-ID");
      var kol = "ABC"[+b.value], s = kol + "2:" + kol + '9;"' + k[0] + '"' + (f.value && b.value !== "2" ? ';C2:C9;"' + f.value + '"' : "");
      el.querySelector(".rm").innerHTML = "Rumus yang setara untuk " + k[0] + ": <b>" + (n.value === "n" ? "=COUNTIFS(" + s : "=SUMIFS(" + (n.value === "4" ? "E2:E9;" : "D2:D9;") + s) + ")</b>";
    }
    [b, n, f].forEach(function (x) { x.onchange = hitung; }); hitung();
  };

  ALAT.lukis = function (el) {
    el.innerHTML = '<h3>Coba: panggil prosedur “gambar segi”</h3><p>Ubah nilai parameternya. Satu prosedur yang sama bisa menghasilkan banyak gambar.</p><label for="lk-s">Banyak sisi: <b></b></label><input id="lk-s" type="range" min="3" max="12" value="4"><label for="lk-u">Prosedur dipanggil: <b></b> kali</label><input id="lk-u" type="range" min="1" max="24" value="8"><svg class="kb-lukis" viewBox="-105 -105 210 210" role="img" aria-label="Hasil gambar"><path/></svg><p role="status"></p>';
    var s = el.querySelector("#lk-s"), u = el.querySelector("#lk-u"), L = el.querySelectorAll("label b");
    function gambar() {
      var n = +s.value, k = +u.value, P = [], i, j, x, y, a;
      for (i = 0; i < k; i++) { x = y = 0; a = i * 2 * Math.PI / k; P.push([[0, 0]]); for (j = 0; j < n; j++) { x += Math.cos(a); y += Math.sin(a); P[i].push([x, y]); a += 2 * Math.PI / n; } }
      var X = [].concat.apply([], P), ax = X.map(function (p) { return p[0]; }), ay = X.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, ax), x1 = Math.max.apply(null, ax), y0 = Math.min.apply(null, ay), y1 = Math.max.apply(null, ay), z = 200 / Math.max(x1 - x0, y1 - y0);
      el.querySelector("path").setAttribute("d", P.map(function (p) { return "M" + p.map(function (q) { return ((q[0] - (x0 + x1) / 2) * z).toFixed(1) + " " + ((q[1] - (y0 + y1) / 2) * z).toFixed(1); }).join("L"); }).join(""));
      L[0].textContent = n; L[1].textContent = k;
      function d(v) { return (Math.round(v * 100) / 100).toLocaleString("id-ID"); }
      el.querySelector("[role=status]").textContent = "Di dalam prosedur: ulangi " + n + " kali, putar 360 : " + n + " = " + d(360 / n) + " derajat. Di luar: ulangi " + k + " kali, putar 360 : " + k + " = " + d(360 / k) + " derajat.";
    }
    s.oninput = u.oninput = gambar; gambar();
  };

  ALAT.hitung = function (el) {
    el.innerHTML = '<h3>Coba: mesin hitung dan jejak programnya</h3><p>Masukkan dua bilangan dan pilih operasinya. Jejak program menunjukkan langkah yang dijalankan.</p><label for="mh-a">Bilangan pertama</label><input id="mh-a" inputmode="decimal" value="12"><label for="mh-o">Operasi</label><select id="mh-o"><option>+</option><option>-</option><option>×</option><option>:</option></select><label for="mh-b">Bilangan kedua</label><input id="mh-b" inputmode="decimal" value="4"><div class="kb-tombol-baris"><button type="button" class="kb-tombol">Hitung</button></div><p role="status"></p><ol class="jejak"></ol>';
    var a = el.querySelector("#mh-a"), o = el.querySelector("#mh-o"), b = el.querySelector("#mh-b");
    function angka(v) { v = v.trim().replace(",", "."); return /^-?\d+(\.\d+)?$/.test(v) ? +v : NaN; }
    function f(n) { return (Math.round(n * 1e6) / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 6 }); }
    el.querySelector(".kb-tombol").onclick = function () {
      var x = angka(a.value), y = angka(b.value), j = ["Simpan masukan ke variabel a, operasi, dan b"], h;
      if (isNaN(x) || isNaN(y)) { h = "Masukan harus berupa angka."; j.push("Periksa: apakah a dan b angka? Tidak, tampilkan pesan"); }
      else {
        j.push("Periksa: apakah a dan b angka? Ya, a = " + f(x) + " dan b = " + f(y));
        ["+", "-", "×", ":"].some(function (p) { j.push("Jika operasi = " + p + "? " + (p === o.value ? "Ya" : "Tidak, lanjut")); return p === o.value; });
        if (o.value === ":" && y === 0) { h = "Tidak bisa membagi dengan nol."; j.push("Jika b = 0? Ya, tampilkan pesan"); }
        else { if (o.value === ":") j.push("Jika b = 0? Tidak, lanjut"); var r = o.value === "+" ? x + y : o.value === "-" ? x - y : o.value === "×" ? x * y : x / y; h = "Hasil: " + f(x) + " " + o.value + " " + f(y) + " = " + f(r); j.push("Atur hasil ke a " + o.value + " b, lalu tampilkan"); }
      }
      el.querySelector("[role=status]").textContent = h;
      var ol = el.querySelector(".jejak"); ol.textContent = ""; j.forEach(function (t) { var l = document.createElement("li"); l.textContent = t; ol.appendChild(l); });
    };
    el.querySelector(".kb-tombol").click();
  };

  ALAT.tuts = function (el) {
    var N = [["Do", 261.63], ["Re", 293.66], ["Mi", 329.63], ["Fa", 349.23], ["Sol", 392], ["La", 440], ["Si", 493.88], ["Do’", 523.25]], ac;
    el.innerHTML = '<h3>Coba: synthesizer virtual</h3><p>Ketuk tuts atau tekan angka 1–8 di keyboard. Pada Makey Makey, tombol inilah yang diganti dengan gelas berisi air.</p><div class="kb-tuts"></div><label for="tn-b">Bentuk gelombang (warna suara)</label><select id="tn-b"><option value="sine">Lembut (sine)</option><option value="triangle">Seruling (triangle)</option><option value="square">Gim retro (square)</option></select><p role="status">Lagu latihan: 1 1 5 5 6 6 5 – 4 4 3 3 2 2 1</p>';
    var k = el.querySelector(".kb-tuts"), s = el.querySelector("select");
    function bunyi(i) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = ac || new C(); ac.resume();
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = s.value; o.frequency.value = N[i][1];
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(s.value === "square" ? .08 : .25, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .7);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .75);
      var b = k.children[i]; b.classList.add("main"); setTimeout(function () { b.classList.remove("main"); }, 180);
    }
    N.forEach(function (n, i) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = n[0] + "<small>" + (i + 1) + "</small>"; b.onclick = function () { bunyi(i); }; k.appendChild(b); });
    document.addEventListener("keydown", function (e) { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector("dialog[open]")) return; if (/^[1-8]$/.test(e.key)) bunyi(+e.key - 1); });
  };

  document.querySelectorAll("[data-alat]").forEach(function (el) { if (ALAT[el.dataset.alat]) ALAT[el.dataset.alat](el); });
})();
