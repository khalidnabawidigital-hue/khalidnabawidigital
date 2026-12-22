/* alat.js — alat interaktif untuk halaman materi. Pakai: <div class="kb-alat" data-alat="biner"></div>
   Pilihan: biner, caesar, statistik, robot, privasi, tuts, phishing, rute, pivot, lukis, hoaks, hitung,
   elemen, ancaman, konverter, kuadrat, parity, kekuatan, lampu, sensor, garis,
   topologi, subnet, mac, kanal, izin, ospf, pat, bandwidth, isp, redaman.
   Dengan isi JSON: terminal, urutan, kategori, firewall */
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

  // Latihan memilih kategori. Soal: [teks, nomor pilihan benar, penjelasan]
  function pilihKategori(judul, pengantar, pilihan, S) {
    return function (el) {
      var i = 0, skor = 0;
      el.innerHTML = "<h3>" + judul + "</h3><p>" + pengantar + '</p><p class="soal"></p><div class="kb-tombol-baris">' + pilihan.map(function (p, k) { return '<button type="button" class="kb-tombol kb-tombol-sepi" data-b="' + k + '">' + p + "</button>"; }).join("") + '</div><p role="status"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-n hidden></button></div>';
      var q = el.querySelector(".soal"), st = el.querySelector("[role=status]"), n = el.querySelector("[data-n]"), P = el.querySelectorAll("[data-b]");
      function kunci(v) { P.forEach(function (b) { b.disabled = v; }); }
      function tampil() { q.innerHTML = "<b>" + (i + 1) + " dari " + S.length + ":</b> " + S[i][0]; st.textContent = ""; n.hidden = true; kunci(false); }
      P.forEach(function (b) { b.onclick = function () { var ok = +b.dataset.b === S[i][1]; if (ok) skor++; st.textContent = (ok ? "Tepat. " : "Jawabannya " + pilihan[S[i][1]] + ". ") + S[i][2]; kunci(true); n.hidden = false; n.textContent = i < S.length - 1 ? "Berikutnya" : "Lihat hasil"; n.focus(); }; });
      n.onclick = function () { if (i >= S.length) { i = skor = 0; tampil(); return; } i++; if (i < S.length) { tampil(); return; } q.textContent = "Kamu tepat " + skor + " dari " + S.length + "."; st.textContent = ""; n.textContent = "Ulangi"; };
      tampil();
    };
  }

  ALAT.elemen = pilihKategori("Coba: elemen mana yang paling berperan?", "Baca kegiatannya, lalu pilih satu elemen Informatika yang paling utama.", ["BK", "TIK", "SK", "JKI", "AD", "AP", "DSI", "PLB"], [
    ["Memecah persiapan pentas seni menjadi tugas-tugas kecil yang berurutan.", 0, "Memecah masalah dan menyusun langkah adalah Berpikir Komputasional."],
    ["Menyusun proposal dan slide presentasi OSIS.", 1, "Memakai aplikasi perkantoran termasuk Teknologi Informasi dan Komunikasi."],
    ["Memilih RAM yang sesuai agar laptop tidak tersendat.", 2, "Perangkat keras dan cara kerjanya dipelajari di Sistem Komputer."],
    ["Mencari tahu mengapa Wi-Fi tersambung tetapi internet tidak jalan.", 3, "Ini urusan Jaringan Komputer dan Internet."],
    ["Membuat grafik jenis sampah di kantin dan menarik kesimpulan.", 4, "Mengolah dan menyajikan data termasuk Analisis Data."],
    ["Membuat gim kuis dengan Scratch.", 5, "Menyusun program termasuk Algoritma dan Pemrograman."],
    ["Menimbang apakah foto teman boleh diunggah tanpa izin.", 6, "Etika dan privasi dipelajari di Dampak Sosial Informatika."],
    ["Merakit alat penyiram tanaman otomatis: sensor, program, data, dan laporan sekaligus.", 7, "Menggabungkan banyak elemen dalam satu karya adalah Praktik Lintas Bidang."]
  ]);

  ALAT.ancaman = pilihKategori("Coba: kenali ancamannya", "Pilih nama ancaman yang paling tepat untuk setiap kejadian.", ["Phishing", "Malware", "Rekayasa sosial lewat telepon", "Pencurian identitas"], [
    ["Email palsu berisi tautan ke halaman login tiruan.", 0, "Phishing memancing korban lewat pesan dan situs tiruan."],
    ["Semua file terkunci dan muncul pesan meminta tebusan.", 1, "Ini ransomware, salah satu jenis malware."],
    ["Seseorang menelepon, mengaku petugas bank, dan membujukmu menyebutkan OTP.", 2, "Pelaku memanipulasi kepercayaan korban lewat percakapan."],
    ["Foto KTP seseorang dipakai orang lain untuk mendaftar pinjaman.", 3, "Data pribadi korban dipakai untuk menyamar sebagai dirinya."],
    ["Gim bajakan ternyata merekam semua ketikanmu.", 1, "Ini spyware jenis keylogger yang menyamar sebagai gim."],
    ["SMS “paket tertahan” memintamu mengisi data kartu di sebuah tautan.", 0, "Phishing lewat SMS disebut juga smishing."]
  ]);

  ALAT.konverter = function (el) {
    el.innerHTML = '<h3>Coba: konverter sistem bilangan</h3><label for="kv-b">Bilangan asal</label><select id="kv-b"><option value="10">Desimal</option><option value="2">Biner</option><option value="8">Oktal</option><option value="16">Heksadesimal</option></select><label for="kv-n">Nilai</label><input id="kv-n" autocomplete="off" maxlength="16" value="45"><p role="status"></p><pre class="cara"></pre>';
    var b = el.querySelector("select"), n = el.querySelector("input"), st = el.querySelector("[role=status]"), cr = el.querySelector(".cara");
    function hitung() {
      var a = +b.value, t = n.value.trim().toUpperCase(), sah = "0123456789ABCDEF".slice(0, a), v = parseInt(t, a);
      if (!t || t.split("").some(function (h) { return sah.indexOf(h) < 0; })) { st.textContent = "Angka yang boleh dipakai: " + sah.split("").join(" "); cr.hidden = true; return; }
      if (v > 65535) { st.textContent = "Nilainya terlalu besar. Batasnya 65535 dalam desimal."; cr.hidden = true; return; }
      st.textContent = "Desimal " + v + " · Biner " + v.toString(2) + " · Oktal " + v.toString(8) + " · Heksadesimal " + v.toString(16).toUpperCase();
      var L = [], x = v;
      if (a === 10) { L.push("Bagi 2, baca sisanya dari bawah ke atas:"); do { L.push(x + " : 2 = " + Math.floor(x / 2) + " sisa " + x % 2); x = Math.floor(x / 2); } while (x); }
      else { L.push("Kalikan tiap angka dengan nilai posisinya:"); t.split("").forEach(function (h, i) { var w = Math.pow(a, t.length - 1 - i); L.push(h + " × " + w + " = " + parseInt(h, a) * w); }); L.push("Jumlah = " + v); }
      cr.hidden = false; cr.textContent = L.join("\n");
    }
    b.onchange = hitung; n.oninput = hitung; hitung();
  };

  ALAT.kuadrat = function (el) {
    el.innerHTML = '<h3>Coba: modul fungsi kuadrat</h3><p>Fungsi: f(x) = ax² + bx + c. Geser nilainya dan lihat grafiknya berubah.</p>' + [["a", -3, 1], ["b", -5, -2], ["c", -5, 1], ["x", -5, 3]].map(function (p) { return '<label for="kq-' + p[0] + '">' + p[0] + ' = <b></b></label><input id="kq-' + p[0] + '" type="range" min="' + p[1] + '" max="' + -p[1] + '" value="' + p[2] + '">'; }).join("") + '<svg class="kb-lukis" viewBox="-105 -105 210 210" role="img" aria-label="Grafik fungsi kuadrat"><line x1="-100" x2="100" y1="0" y2="0"/><line y1="-100" y2="100" x1="0" x2="0"/><path/><circle r="5"/></svg><p role="status"></p>';
    var I = el.querySelectorAll("input"), L = el.querySelectorAll("label b");
    function k(n) { return n < 0 ? "(" + n + ")" : n; }
    function gambar() {
      var v = [].map.call(I, function (i) { return +i.value; }), a = v[0], b = v[1], c = v[2], x = v[3], P = [], buka = true, t, y;
      function f(t) { return a * t * t + b * t + c; }
      v.forEach(function (n, i) { L[i].textContent = n; });
      for (t = -5; t <= 5.001; t += .1) { y = f(t); if (Math.abs(y) > 25) { buka = true; continue; } P.push((buka ? "M" : "L") + (t * 20).toFixed(1) + " " + (-y * 4).toFixed(1)); buka = false; }
      el.querySelector("path").setAttribute("d", P.join(""));
      var t0 = el.querySelector("circle"); t0.setAttribute("cx", x * 20); t0.setAttribute("cy", -f(x) * 4); t0.style.display = Math.abs(f(x)) > 25 ? "none" : "";
      el.querySelector("[role=status]").textContent = "f(" + x + ") = " + k(a) + " × " + k(x) + "² + " + k(b) + " × " + k(x) + " + " + k(c) + " = " + f(x) + (Math.abs(f(x)) > 25 ? " (di luar gambar)" : "");
    }
    I.forEach(function (i) { i.oninput = gambar; }); gambar();
  };

  ALAT.parity = function (el) {
    el.innerHTML = '<h3>Coba: kirim data dengan parity bit</h3><p>Aturannya <b>parity genap</b>: banyaknya angka 1, termasuk parity bit, harus genap.</p><p><b>1. Pengirim.</b> Ketuk untuk menyusun 7 bit data. Bit kedelapan adalah parity bit.</p><div class="kb-bit kirim"></div><p class="ket"></p><p><b>2. Gangguan.</b> Ketuk bit yang diterima untuk membuatnya rusak.</p><div class="kb-bit terima"></div><p role="status"></p>';
    var d = [1, 0, 1, 1, 0, 0, 0], rusak = [0, 0, 0, 0, 0, 0, 0, 0], K = el.querySelector(".kirim"), T = el.querySelector(".terima");
    function jml(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
    function tombol(w, i, nama, f) { var b = document.createElement("button"); b.type = "button"; b.innerHTML = "<b></b><small>" + (i === 7 ? "parity" : "bit " + (i + 1)) + "</small>"; b.setAttribute("aria-label", nama + " " + (i === 7 ? "parity" : "bit " + (i + 1))); if (f) b.onclick = f; else b.disabled = true; w.appendChild(b); }
    function gambar() {
      var s = d.concat(jml(d) % 2), t = s.map(function (b, i) { return rusak[i] ? 1 - b : b; }), n = jml(rusak), g = jml(t) % 2 === 0;
      [[K, s], [T, t]].forEach(function (p) { [].forEach.call(p[0].children, function (b, i) { b.firstChild.textContent = p[1][i]; b.setAttribute("aria-pressed", !!p[1][i]); }); });
      [].forEach.call(T.children, function (b, i) { b.classList.toggle("rusak", !!rusak[i]); });
      el.querySelector(".ket").textContent = "Data berisi " + jml(d) + " angka 1, jadi parity bit = " + s[7] + ".";
      el.querySelector("[role=status]").textContent = "Penerima menghitung " + jml(t) + " angka 1 (" + (g ? "genap" : "ganjil") + "). " + (!n ? "Data dianggap benar." : g ? "Lolos pemeriksaan, padahal " + n + " bit rusak! Inilah kelemahan parity bit." : "Kesalahan terdeteksi, minta kirim ulang.");
    }
    d.concat(0).forEach(function (_, i) { tombol(K, i, "Kirim", i < 7 && function () { d[i] = 1 - d[i]; rusak = rusak.map(function () { return 0; }); gambar(); }); tombol(T, i, "Terima", function () { rusak[i] = 1 - rusak[i]; gambar(); }); });
    gambar();
  };

  ALAT.kekuatan = function (el) {
    el.innerHTML = '<h3>Coba: seberapa kuat pola kata sandi?</h3><p>Kamu tidak perlu mengetik kata sandi. Cukup pilih panjang dan jenis karakternya.</p><label for="kk-p">Panjang: <b></b> karakter</label><input id="kk-p" type="range" min="4" max="20" value="8"><label for="kk-j">Jenis karakter</label><select id="kk-j"><option value="10">Hanya angka</option><option value="26" selected>Hanya huruf kecil</option><option value="62">Huruf besar, kecil, dan angka</option><option value="94">Huruf, angka, dan simbol</option></select><p role="status"></p><p>Perkiraan untuk sandi yang benar-benar acak, dengan anggapan penyerang mencoba 10 miliar kemungkinan per detik. Sandi dari nama atau kata umum jauh lebih cepat ditebak.</p>';
    var p = el.querySelector("input"), j = el.querySelector("select");
    function hitung() {
      var d = Math.pow(+j.value, +p.value) / 1e10, th = d / 31557600, f = function (n) { return Math.round(n).toLocaleString("id-ID"); }, w;
      el.querySelector("label b").textContent = p.value;
      w = d < 1 ? "kurang dari 1 detik" : d < 60 ? "sekitar " + f(d) + " detik" : d < 3600 ? "sekitar " + f(d / 60) + " menit" : d < 86400 ? "sekitar " + f(d / 3600) + " jam" : th < 1 ? "sekitar " + f(d / 86400) + " hari" : th < 1e3 ? "sekitar " + f(th) + " tahun" : th < 1e6 ? "sekitar " + f(th / 1e3) + " ribu tahun" : th < 1e9 ? "sekitar " + f(th / 1e6) + " juta tahun" : "lebih dari 1 miliar tahun";
      el.querySelector("[role=status]").textContent = "Semua kemungkinan habis dicoba dalam " + w + ".";
    }
    p.oninput = hitung; j.onchange = hitung; hitung();
  };

  ALAT.lampu = function (el) {
    var F = [["Merah", 13, 5], ["Hijau", 11, 4], ["Kuning", 12, 2]], jalan = 0, W;
    el.innerHTML = '<h3>Coba: simulasi lampu lalu lintas</h3><p>Atur lama menyala, lalu jalankan. Pin yang HIGH mendapat tegangan sehingga LED menyala.</p><div class="kb-lampu" aria-hidden="true"><i class="l-m"></i><i class="l-k"></i><i class="l-h"></i></div>' + F.map(function (f, i) { return '<label for="lp-' + i + '">' + f[0] + ": <b></b> detik</label><input id=\"lp-" + i + '" type="range" min="1" max="8" value="' + f[2] + '">'; }).join("") + '<div class="kb-tombol-baris"><button type="button" class="kb-tombol">Jalankan</button></div><p role="status"></p>';
    var I = el.querySelectorAll("input"), B = el.querySelector("button"), st = el.querySelector("[role=status]"), KL = [".l-m", ".l-h", ".l-k"];
    function label() { I.forEach(function (x) { x.previousElementSibling.querySelector("b").textContent = x.value; }); }
    function nyala(i) { KL.forEach(function (k, n) { el.querySelector(k).classList.toggle("on", n === i); }); }
    function fase(i) {
      nyala(i); st.textContent = [13, 12, 11].map(function (p) { return "pin " + p + " " + (p === F[i][1] ? "HIGH" : "LOW"); }).join(" · ") + " · tunggu " + I[i].value + " detik (" + F[i][0].toLowerCase() + ")";
      W = setTimeout(function () { fase((i + 1) % 3); }, I[i].value * 1000);
    }
    I.forEach(function (x) { x.oninput = label; });
    B.onclick = function () { jalan = !jalan; clearTimeout(W); B.textContent = jalan ? "Hentikan" : "Jalankan"; if (jalan) fase(0); else { nyala(-1); st.textContent = "Program berhenti."; } };
    label();
  };

  ALAT.sensor = function (el) {
    var M = { cahaya: ["Cahaya di sekitar tanaman", "gelap", "terang", "Lampu tanaman", 400, function (v) { return Math.round(v * 10.23); }, "<"], tanah: ["Kelembapan tanah", "kering", "basah", "Pompa air", 600, function (v) { return Math.round(1023 - v * 7); }, ">"] };
    el.innerHTML = '<h3>Coba: sensor dan ambang batas</h3><label for="sn-j">Proyek</label><select id="sn-j"><option value="cahaya">Sensor cahaya tanaman</option><option value="tanah">Sensor kelembapan tanah</option></select><label for="sn-v" class="lv"></label><input id="sn-v" type="range" min="0" max="100" value="25"><label for="sn-a">Ambang batas: <b></b></label><input id="sn-a" type="range" min="100" max="900" step="50"><p role="status"></p>';
    var j = el.querySelector("select"), v = el.querySelector("#sn-v"), a = el.querySelector("#sn-a");
    function hitung() {
      var m = M[j.value], n = m[5](+v.value), on = m[6] === "<" ? n < +a.value : n > +a.value;
      el.querySelector(".lv").textContent = m[0] + " (kiri " + m[1] + ", kanan " + m[2] + ")"; el.querySelectorAll("label b")[0].textContent = a.value;
      el.querySelector("[role=status]").textContent = "Pin A0 membaca " + n + ". Apakah " + n + " " + m[6] + " " + a.value + "? " + (on ? "Ya, " + m[3].toLowerCase() + " MENYALA." : "Tidak, " + m[3].toLowerCase() + " MATI.");
    }
    j.onchange = function () { a.value = M[j.value][4]; hitung(); }; v.oninput = a.oninput = hitung; j.onchange();
  };

  ALAT.garis = function (el) {
    function R(t) { return 62 + 13 * Math.sin(3 * t); }
    function hitam(x, y) { return Math.abs(Math.hypot(x, y) - R(Math.atan2(y, x))) < 4.5; }
    var P = [], t, x, y, a, put, la, W;
    for (t = 0; t < 6.29; t += .05) P.push((R(t) * Math.cos(t)).toFixed(1) + " " + (R(t) * Math.sin(t)).toFixed(1));
    el.innerHTML = '<h3>Coba: robot line follower</h3><p>Dua sensor di depan robot membaca garis. Cari kecepatan tertinggi yang masih bisa menyelesaikan satu putaran.</p><label for="gr-v">Kecepatan: <b></b></label><input id="gr-v" type="range" min="1" max="6" value="2"><svg class="kb-lukis kb-garis" viewBox="-105 -105 210 210" role="img" aria-label="Lintasan robot"><path d="M' + P.join("L") + 'Z"/><g><rect x="-9" y="-8" width="16" height="16" rx="4"/><circle cx="9" cy="-7" r="3"/><circle cx="9" cy="7" r="3"/></g></svg><div class="kb-tombol-baris"><button type="button" class="kb-tombol">Jalankan robot</button></div><p role="status"></p>';
    var v = el.querySelector("input"), st = el.querySelector("[role=status]"), g = el.querySelector("g"), S = el.querySelectorAll("circle");
    function awal() { x = R(0); y = 0; a = Math.PI / 2 + .5; put = la = 0; taruh(); }
    function taruh() { g.setAttribute("transform", "translate(" + x + " " + y + ") rotate(" + a * 57.2958 + ")"); }
    function baca(k) { return hitam(x + 9 * Math.cos(a) - k * 7 * Math.sin(a), y + 9 * Math.sin(a) + k * 7 * Math.cos(a)); }
    function langkah() {
      var L = baca(-1), K = baca(1), d;
      S[0].classList.toggle("on", L); S[1].classList.toggle("on", K);
      if (L && !K) a -= .16; else if (K && !L) a += .16;
      x += v.value * Math.cos(a); y += v.value * Math.sin(a); taruh();
      t = Math.atan2(y, x); d = t - la; if (d > 3) d -= 2 * Math.PI; if (d < -3) d += 2 * Math.PI; put += d; la = t;
      if (Math.abs(Math.hypot(x, y) - R(t)) > 22) { st.textContent = "Robot keluar jalur. Terlalu cepat: robot sudah lewat sebelum sempat berbelok."; return; }
      if (put > 2 * Math.PI) { st.textContent = "Satu putaran selesai dengan kecepatan " + v.value + "!"; return; }
      st.textContent = L && K ? "Kiri hitam, kanan hitam: maju" : L ? "Kiri hitam: belok kiri" : K ? "Kanan hitam: belok kanan" : "Kiri putih, kanan putih: maju";
      W = setTimeout(langkah, 25);
    }
    v.oninput = function () { clearTimeout(W); el.querySelector("label b").textContent = v.value; awal(); st.textContent = "Siap di garis mulai."; };
    el.querySelector("button").onclick = function () { v.oninput(); langkah(); };
    v.oninput();
  };

  /* ---- Alat dengan isi dari halaman: tulis datanya di <script type="application/json"> di dalam kotaknya ---- */
  function dataIsi(el) { return JSON.parse(el.querySelector("script").textContent); }
  function aman(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  ALAT.kategori = function (el) { var d = dataIsi(el); pilihKategori(aman(d.judul), aman(d.pengantar), d.pilihan.map(aman), d.soal.map(function (s) { return [aman(s[0]), s[1], s[2]]; }))(el); };

  // Terminal terpandu. langkah: { p: prompt, t: tugas, j: [jawaban yang diterima], h: hasil }
  var nomorTerm = 0;
  ALAT.terminal = function (el) {
    var d = dataIsi(el), i = 0, id = "tm-" + ++nomorTerm;
    el.innerHTML = "<h3>" + aman(d.judul) + "</h3>" + (d.pengantar ? "<p>" + aman(d.pengantar) + "</p>" : "") + '<pre class="kb-term" tabindex="0"></pre><form><label for="' + id + '"></label><input id="' + id + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><div class="kb-tombol-baris"><button class="kb-tombol">Jalankan</button><button type="button" class="kb-tombol kb-tombol-sepi">Lihat jawaban</button></div></form><p role="status"></p>';
    var log = el.querySelector("pre"), f = el.querySelector("form"), q = el.querySelector("label"), n = el.querySelector("input"), st = el.querySelector("[role=status]"), B = el.querySelectorAll("button");
    function rapi(t) { t = t.trim().replace(/\s+/g, " "); return d.kecil ? t.toLowerCase() : t; }
    function tampil() {
      var L = d.langkah[i];
      if (!L) { q.textContent = "Semua langkah selesai."; n.hidden = true; B[1].hidden = true; B[0].textContent = "Ulangi dari awal"; return; }
      q.textContent = "Langkah " + (i + 1) + " dari " + d.langkah.length + ": " + L.t; n.value = "";
    }
    f.onsubmit = function (e) {
      e.preventDefault();
      if (i >= d.langkah.length) { i = 0; log.textContent = ""; n.hidden = B[1].hidden = false; B[0].textContent = "Jalankan"; st.textContent = ""; tampil(); return; }
      var L = d.langkah[i];
      if (!n.value.trim()) return;
      if (!L.j.some(function (j) { return rapi(j) === rapi(n.value); })) { st.textContent = "Belum tepat. Periksa ejaan, spasi, dan urutannya."; return; }
      log.textContent += L.p + " " + n.value.trim() + "\n" + (L.h ? L.h + "\n" : ""); log.scrollTop = log.scrollHeight;
      st.textContent = "Benar."; i++; tampil();
    };
    B[1].onclick = function () { st.textContent = "Jawaban: " + d.langkah[i].j[0]; n.focus(); };
    tampil();
  };

  ALAT.urutan = function (el) {
    var d = dataIsi(el), k, A;
    el.innerHTML = "<h3>" + aman(d.judul) + '</h3><p>Ketuk langkahnya sesuai urutan yang benar.</p><ol></ol><div class="kb-tombol-baris pil"></div><p role="status"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol kb-tombol-sepi" data-u>Acak ulang</button></div>';
    var ol = el.querySelector("ol"), w = el.querySelector(".pil"), st = el.querySelector("[role=status]");
    function mulai() {
      k = 0; ol.textContent = w.textContent = st.textContent = "";
      A = d.isi.map(function (t, i) { return [Math.random(), t, i]; }).sort(function (a, b) { return a[0] - b[0]; });
      A.forEach(function (x) { var b = document.createElement("button"); b.type = "button"; b.className = "kb-tombol kb-tombol-sepi kb-panjang"; b.textContent = x[1]; b.dataset.i = x[2]; b.onclick = function () { if (x[2] !== k) { st.textContent = "Belum. Ada langkah lain sebelum itu."; return; } k++; var l = document.createElement("li"); l.textContent = x[1]; ol.appendChild(l); b.remove(); st.textContent = k === d.isi.length ? "Urutannya benar semua!" : "Benar, lanjutkan."; }; w.appendChild(b); });
    }
    el.querySelector("[data-u]").onclick = mulai; mulai();
  };

  ALAT.topologi = function (el) {
    var P = function (n) { return { x: 190 + 120 * Math.cos(n), y: 105 + 78 * Math.sin(n) }; }, D = Math.PI / 180, L5 = [-90, -18, 54, 126, 198].map(function (a) { return P(a * D); });
    var T = {
      Bus: { n: { PC1: [50, 50], PC2: [145, 50], PC3: [235, 50], PC4: [330, 50] }, g: [["kabel utama", [20, 130], [360, 130]]], e: [["PC1", "T"], ["PC2", "T"], ["PC3", "T"], ["PC4", "T"]], k: "Bus memakai satu kabel utama dengan terminator di kedua ujung. Kalau kabel utama putus, sinyal memantul dan seluruh segmen terganggu." },
      Star: { n: { PC1: [60, 40], PC2: [320, 40], PC3: [60, 170], PC4: [320, 170], Switch: [190, 105] }, e: [["PC1", "Switch"], ["PC2", "Switch"], ["PC3", "Switch"], ["PC4", "Switch"]], k: "Satu kabel putus hanya memengaruhi satu komputer. Kalau switch mati, semuanya terputus." },
      Ring: { n: { PC1: [190, 28], PC2: [320, 105], PC3: [190, 182], PC4: [60, 105] }, e: [["PC1", "PC2"], ["PC2", "PC3"], ["PC3", "PC4"], ["PC4", "PC1"]], k: "Pada ring satu arah, data berkeliling melewati setiap komputer. Satu titik putus menghentikan putaran." },
      Mesh: { n: { PC1: [L5[0].x, L5[0].y], PC2: [L5[1].x, L5[1].y], PC3: [L5[2].x, L5[2].y], PC4: [L5[3].x, L5[3].y], PC5: [L5[4].x, L5[4].y] }, e: [], k: "Setiap perangkat punya sambungan ke semua perangkat lain. Kabel yang diperlukan = n × (n − 1) : 2." },
      Tree: { n: { "SW-Inti": [190, 28], "SW-A": [95, 100], "SW-B": [285, 100], PC1: [45, 178], PC2: [145, 178], PC3: [235, 178], PC4: [335, 178] }, e: [["SW-Inti", "SW-A"], ["SW-Inti", "SW-B"], ["SW-A", "PC1"], ["SW-A", "PC2"], ["SW-B", "PC3"], ["SW-B", "PC4"]], k: "Tree menggabungkan beberapa star secara bertingkat. Kabel di dekat pusat berpengaruh ke lebih banyak komputer." }
    };
    [1, 2, 3, 4, 5].forEach(function (a) { for (var b = a + 1; b < 6; b++) T.Mesh.e.push(["PC" + a, "PC" + b]); });
    el.innerHTML = '<h3>Coba: putuskan kabelnya</h3><label for="tp-t">Topologi</label><select id="tp-t">' + Object.keys(T).map(function (t) { return "<option>" + t + "</option>"; }).join("") + '</select><label for="tp-p">Bagian yang rusak</label><select id="tp-p"></select><div class="gbr"></div><p role="status"></p><p class="ket"></p>';
    var s = el.querySelector("#tp-t"), r = el.querySelector("#tp-p");
    function isi() { var t = T[s.value]; r.innerHTML = '<option value="">Tidak ada</option>' + (s.value === "Bus" ? '<option value="B">Kabel utama</option>' : "") + t.e.map(function (e, i) { return '<option value="' + i + '">Kabel ' + e[0] + "–" + (e[1] === "T" ? "kabel utama" : e[1]) + "</option>"; }).join("") + Object.keys(t.n).filter(function (n) { return n[0] === "S"; }).map(function (n) { return '<option value="' + n + '">' + n + " mati</option>"; }).join(""); gambar(); }
    function gambar() {
      var t = T[s.value], v = r.value, pc = Object.keys(t.n).filter(function (n) { return n[0] === "P"; }), g = "", semua = v === "B" || s.value === "Ring" && v !== "", hidup = t.e.filter(function (e, i) { return String(i) !== v && e.indexOf(v) < 0; });
      function jangkau(a) { var S = [a], i, u; for (i = 0; i < S.length; i++) { u = S[i]; hidup.forEach(function (e) { var o = e[0] === u ? e[1] : e[1] === u ? e[0] : 0; if (o && S.indexOf(o) < 0) S.push(o); }); } return pc.filter(function (p) { return S.indexOf(p) >= 0; }); }
      var kel = []; pc.forEach(function (p) { var j = semua ? [p] : jangkau(p); if (!kel.some(function (k) { return k.indexOf(p) >= 0; })) kel.push(j); });
      if (t.g) g += '<line x1="20" y1="130" x2="360" y2="130" class="' + (v === "B" ? "r-mati" : "r-pakai") + '"/><rect x="12" y="122" width="8" height="16"/><rect x="360" y="122" width="8" height="16"/>';
      t.e.forEach(function (e, i) { var a = t.n[e[0]], b = e[1] === "T" ? [a[0], 130] : t.n[e[1]]; g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + (hidup.indexOf(e) < 0 ? "r-mati" : "") + '"/>'; if (String(i) === v) g += '<text x="' + (a[0] + b[0]) / 2 + '" y="' + ((a[1] + b[1]) / 2 + 6) + '" class="r-x">×</text>'; });
      Object.keys(t.n).forEach(function (n) { var c = t.n[n], pusat = n[0] === "S", ok = pusat ? n !== v : kel.some(function (k) { return k.indexOf(n) >= 0 && k.length > 1; }); g += '<rect x="' + (c[0] - (pusat ? 33 : 23)) + '" y="' + (c[1] - 16) + '" width="' + (pusat ? 66 : 46) + '" height="32" rx="8" class="' + (ok ? "t-ok" : "t-mati") + '"/><text x="' + c[0] + '" y="' + (c[1] + 5) + '" class="' + (ok ? "r-putih" : "") + '">' + n + "</text>"; });
      el.querySelector(".gbr").innerHTML = '<svg class="kb-rute" viewBox="0 0 380 210" role="img" aria-label="Gambar topologi ' + s.value + '">' + g + "</svg>";
      el.querySelector("[role=status]").textContent = kel.length === 1 ? "Semua komputer masih bisa berkomunikasi." : semua ? "Semua komputer terganggu." : "Terpisah menjadi: " + kel.map(function (k) { return k.join(", "); }).join(" | ");
      el.querySelector(".ket").textContent = t.k;
    }
    s.onchange = isi; r.onchange = gambar; isi();
  };

  ALAT.subnet = function (el) {
    var o = ""; for (var i = 8; i <= 30; i++) o += '<option value="' + i + '"' + (i === 26 ? " selected" : "") + ">/" + i + "</option>";
    el.innerHTML = '<h3>Coba: kalkulator subnet</h3><p>Hitung dulu di kertas, lalu cocokkan di sini.</p><label for="sb-i">Alamat IP</label><input id="sb-i" inputmode="decimal" autocomplete="off" maxlength="15" value="192.168.10.70"><label for="sb-p">Prefix (CIDR)</label><select id="sb-p">' + o + '</select><p role="status"></p><div class="kb-tabel"><table></table></div>';
    var ip = el.querySelector("input"), p = el.querySelector("select"), st = el.querySelector("[role=status]"), tb = el.querySelector("table");
    function t(n) { return [24, 16, 8, 0].map(function (g) { return Math.floor(n / Math.pow(2, g)) % 256; }).join("."); }
    function hitung() {
      var a = ip.value.trim().split("."), ok = a.length === 4 && a.every(function (x) { return /^\d{1,3}$/.test(x) && +x < 256; });
      tb.parentNode.hidden = !ok; if (!ok) { st.textContent = "Alamat IPv4 terdiri atas empat angka 0–255 yang dipisah titik."; return; }
      var n = a.reduce(function (x, y) { return x * 256 + +y; }, 0), k = Math.pow(2, 32 - p.value), net = Math.floor(n / k) * k, m = t(4294967296 - k);
      st.textContent = ip.value.trim() + "/" + p.value + (n === net ? " adalah alamat jaringan" : n === net + k - 1 ? " adalah alamat broadcast" : " berada di jaringan " + t(net) + "/" + p.value) + ".";
      tb.innerHTML = [["Subnet mask", m], ["Alamat jaringan", t(net)], ["Host pertama", t(net + 1)], ["Host terakhir", t(net + k - 2)], ["Broadcast", t(net + k - 1)], ["Jumlah alamat", k.toLocaleString("id-ID")], ["Host yang bisa dipakai", (k - 2).toLocaleString("id-ID")], ["Jaringan berikutnya", net + k > 4294967295 ? "-" : t(net + k)]].map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + r[1] + "</td></tr>"; }).join("");
    }
    ip.oninput = hitung; p.onchange = hitung; hitung();
  };

  ALAT.mac = function (el) {
    var N = ["PC-A", "PC-B", "PC-C", "PC-D"], M = ["AA:AA", "BB:BB", "CC:CC", "DD:DD"], tab = {}, o = N.map(function (n, i) { return '<option value="' + i + '">' + n + " (port " + (i + 1) + ")</option>"; }).join("");
    el.innerHTML = '<h3>Coba: switch belajar alamat MAC</h3><p>Alamat MAC disingkat agar mudah dibaca. Kirim beberapa frame dan amati tabelnya.</p><label for="mc-a">Pengirim</label><select id="mc-a">' + o + '</select><label for="mc-b">Tujuan</label><select id="mc-b">' + o + '</select><div class="kb-tombol-baris"><button type="button" class="kb-tombol">Kirim frame</button><button type="button" class="kb-tombol kb-tombol-sepi">Kosongkan tabel</button></div><p role="status"></p><div class="kb-tabel"><table></table></div>';
    var a = el.querySelector("#mc-a"), b = el.querySelector("#mc-b"), B = el.querySelectorAll("button"), st = el.querySelector("[role=status]");
    function tabel() { el.querySelector("table").innerHTML = "<tr><th>Alamat MAC</th><th>Port</th></tr>" + (Object.keys(tab).map(function (i) { return "<tr><td>" + M[i] + " (" + N[i] + ")</td><td>" + (+i + 1) + "</td></tr>"; }).join("") || '<tr><td colspan="2">Masih kosong</td></tr>'); }
    b.value = "3";
    B[0].onclick = function () {
      if (a.value === b.value) { st.textContent = "Pengirim dan tujuan harus berbeda."; return; }
      var baru = !tab[a.value], kenal = tab[b.value]; tab[a.value] = 1; tabel();
      st.textContent = (baru ? "Switch mencatat " + N[a.value] + " di port " + (+a.value + 1) + ". " : "") + (kenal ? "Tujuan sudah dikenal: frame hanya dikirim ke port " + (+b.value + 1) + "." : "Tujuan belum dikenal: frame dikirim ke semua port lain (flooding): " + [0, 1, 2, 3].filter(function (i) { return i !== +a.value; }).map(function (i) { return i + 1; }).join(", ") + ".");
    };
    B[1].onclick = function () { tab = {}; tabel(); st.textContent = "Tabel kosong, seperti switch yang baru dinyalakan."; }; tabel();
  };

  ALAT.kanal = function (el) {
    var o = ""; for (var i = 1; i <= 11; i++) o += "<option>" + i + "</option>";
    el.innerHTML = '<h3>Coba: atur channel tiga access point</h3><p>Ketiga AP 2,4 GHz berdekatan. Pilih channel agar tidak saling tumpang tindih.</p>' + ["A", "B", "C"].map(function (n) { return '<label for="kn-' + n + '">AP ' + n + '</label><select id="kn-' + n + '">' + o + "</select>"; }).join("") + '<svg class="kb-kanal" viewBox="-12 0 326 110" role="img" aria-label="Grafik channel Wi-Fi"></svg><p role="status"></p>';
    var S = el.querySelectorAll("select"); S[0].value = 1; S[1].value = 3; S[2].value = 6;
    function hitung() {
      var v = [].map.call(S, function (s) { return +s.value; }), g = "", b = [], i;
      for (i = 1; i <= 11; i++) g += '<text x="' + (40 + (i - 1) * 22) + '" y="106">' + i + "</text>";
      v.forEach(function (c, k) { var x = 40 + (c - 1) * 22; g += '<path class="k' + k + '" d="M' + (x - 48) + " 90 Q" + (x - 40) + " 25 " + x + " 25 Q" + (x + 40) + " 25 " + (x + 48) + ' 90 Z"/><text x="' + x + '" y="' + (18 - 0) + '">' + (v.indexOf(c) === k ? v.map(function (z, q) { return z === c ? "ABC"[q] : ""; }).join("") : "") + "</text>"; });
      [[0, 1], [0, 2], [1, 2]].forEach(function (p) { if (Math.abs(v[p[0]] - v[p[1]]) < 5) b.push("AP " + "ABC"[p[0]] + " dan " + "ABC"[p[1]]); });
      el.querySelector("svg").innerHTML = g; el.querySelector("[role=status]").textContent = b.length ? "Saling mengganggu: " + b.join("; ") + "." : "Bagus! Tidak ada channel yang tumpang tindih.";
    }
    S.forEach(function (s) { s.onchange = hitung; }); hitung();
  };

  ALAT.izin = function (el) {
    var G = ["Pemilik (u)", "Grup (g)", "Lainnya (o)"], I = [["r", "baca", 4], ["w", "tulis", 2], ["x", "jalankan", 1]], v = [6, 4, 0];
    el.innerHTML = "<h3>Coba: kalkulator chmod</h3><p>Ketuk izin yang ingin diberikan.</p>" + G.map(function (g, a) { return "<p><b>" + g + '</b></p><div class="kb-tombol-baris">' + I.map(function (i) { return '<button type="button" class="kb-tombol kb-tombol-sepi" data-g="' + a + '" data-n="' + i[2] + '">' + i[0] + " " + i[1] + " (" + i[2] + ")</button>"; }).join("") + "</div>"; }).join("") + '<p role="status"></p>';
    function gambar() {
      el.querySelectorAll("[data-g]").forEach(function (b) { b.setAttribute("aria-pressed", !!(v[b.dataset.g] & b.dataset.n)); });
      el.querySelector("[role=status]").textContent = "chmod " + v.join("") + " berkas.txt → -" + v.map(function (n) { return I.map(function (i) { return n & i[2] ? i[0] : "-"; }).join(""); }).join("") + (v[2] & 2 ? " · Hati-hati: semua orang bisa mengubah berkas ini." : "");
    }
    el.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { v[b.dataset.g] ^= b.dataset.n; gambar(); }; }); gambar();
  };

  ALAT.ospf = function (el) {
    var N = { R1: [45, 95], R2: [190, 30], R3: [190, 160], R4: [335, 95] }, E = [["R1", "R2", 1], ["R2", "R4", 1], ["R1", "R3", 10], ["R3", "R4", 10], ["R1", "R4", 64], ["R2", "R3", 1]], P = [[1, "100 Mbps (cost 1)"], [10, "10 Mbps (cost 10)"], [64, "1,5 Mbps (cost 64)"], [0, "Putus"]];
    el.innerHTML = '<h3>Coba: jalur RIP dan OSPF dari R1 ke R4</h3><p>Ubah kecepatan atau putuskan sambungan, lalu bandingkan pilihannya.</p>' + E.map(function (e, i) { return '<label for="os-' + i + '">' + e[0] + "–" + e[1] + '</label><select id="os-' + i + '">' + P.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === e[2] ? " selected" : "") + ">" + p[1] + "</option>"; }).join("") + "</select>"; }).join("") + '<div class="gbr"></div><p role="status"></p>';
    function hitung() {
      var c = E.map(function (e, i) { return +el.querySelector("#os-" + i).value; }), J = [];
      (function cari(n, j, t) { if (n === "R4") { J.push([j, t]); return; } E.forEach(function (e, i) { var o = e[0] === n ? e[1] : e[1] === n ? e[0] : 0; if (o && c[i] && j.indexOf(o) < 0) cari(o, j.concat(o), t + c[i]); }); })("R1", ["R1"], 0);
      function pilih(f) { var m = Math.min.apply(0, J.map(f)); return J.filter(function (x) { return f(x) === m; }); }
      var os = J.length ? pilih(function (x) { return x[1]; }) : [], ri = J.length ? pilih(function (x) { return x[0].length; }) : [];
      function teks(a) { return a.map(function (x) { return x[0].join(" → "); }).join(" atau "); }
      el.querySelector(".gbr").innerHTML = '<svg class="kb-rute" viewBox="0 0 380 190" role="img" aria-label="Empat router">' + E.map(function (e, i) { var a = N[e[0]], b = N[e[1]], pakai = os.some(function (x) { var k = x[0].indexOf(e[0]), l = x[0].indexOf(e[1]); return k >= 0 && l >= 0 && Math.abs(k - l) === 1; }); return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" class="' + (!c[i] ? "r-mati" : pakai ? "r-pakai" : "") + '"/><text x="' + ((a[0] + b[0]) / 2 + (i === 4 ? 45 : i === 5 ? 14 : 0)) + '" y="' + ((a[1] + b[1]) / 2 - 7) + '">' + (c[i] || "×") + "</text>"; }).join("") + Object.keys(N).map(function (n) { return '<rect x="' + (N[n][0] - 23) + '" y="' + (N[n][1] - 16) + '" width="46" height="32" rx="8" class="t-ok"/><text x="' + N[n][0] + '" y="' + (N[n][1] + 5) + '" class="r-putih">' + n + "</text>"; }).join("") + "</svg>";
      el.querySelector("[role=status]").innerHTML = J.length ? "OSPF: " + teks(os) + " (total cost " + os[0][1] + ").<br>RIP: " + teks(ri) + " (" + (ri[0][0].length - 1) + " lompatan)." : "R4 tidak dapat dicapai. Tidak ada jalur tersisa.";
    }
    el.querySelectorAll("select").forEach(function (s) { s.onchange = hitung; }); hitung();
  };

  ALAT.pat = function (el) {
    var T = [], port = { 11: 50001, 12: 50001, 13: 50007 };
    el.innerHTML = '<h3>Coba: router mencatat terjemahan NAT</h3><p>IP publik router: 203.0.113.2. Kirim permintaan, lalu amati tabelnya.</p><div class="kb-tombol-baris">' + [11, 12, 13].map(function (n) { return '<button type="button" class="kb-tombol" data-h="' + n + '">PC .' + n + " buka web</button>"; }).join("") + '</div><div class="kb-tabel"><table></table></div><label for="pt-p">Paket dari internet menuju port</label><input id="pt-p" inputmode="numeric" maxlength="5" autocomplete="off" value="50001"><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-m>Kirim ke router</button><button type="button" class="kb-tombol kb-tombol-sepi" data-k>Kosongkan</button></div><p role="status"></p>';
    var st = el.querySelector("[role=status]"), t = el.querySelector("table");
    function tabel() { t.innerHTML = "<tr><th>Alamat dalam</th><th>Alamat publik</th></tr>" + (T.map(function (r) { return "<tr><td>192.168.10." + r[0] + ":" + r[1] + "</td><td>203.0.113.2:" + r[2] + "</td></tr>"; }).join("") || '<tr><td colspan="2">Masih kosong</td></tr>'); }
    el.querySelectorAll("[data-h]").forEach(function (b) { b.onclick = function () { var h = +b.dataset.h, a = port[h]++, p = a; while (T.some(function (r) { return r[2] === p; })) p++; T.push([h, a, p]); if (T.length > 6) T.shift(); tabel(); st.textContent = "192.168.10." + h + ":" + a + " keluar sebagai 203.0.113.2:" + p + (p === a ? ". Port asli masih bebas, jadi tetap dipakai." : ". Port asli sudah terpakai, jadi router menggantinya."); }; });
    el.querySelector("[data-m]").onclick = function () { var p = +el.querySelector("input").value, r = T.filter(function (x) { return x[2] === p; })[0]; st.textContent = r ? "Port " + p + " ada di tabel. Paket diteruskan ke 192.168.10." + r[0] + ":" + r[1] + "." : "Port " + (p || "itu") + " tidak ada di tabel. Router tidak tahu tujuannya di LAN, jadi paket tidak diteruskan."; };
    el.querySelector("[data-k]").onclick = function () { T = []; tabel(); st.textContent = "Tabel dikosongkan."; }; tabel();
  };

  // isi: { judul, pengantar, aturan: [[teks, awalan IP sumber, port, "accept"/"drop"]], paket: [[teks, IP sumber, port]] }
  ALAT.firewall = function (el) {
    var d = dataIsi(el), A = d.aturan.slice(), i = "fw-" + Math.random().toString(36).slice(2, 7);
    el.innerHTML = "<h3>" + aman(d.judul) + "</h3><p>" + aman(d.pengantar) + '</p><ol class="atur"></ol><label for="' + i + '">Paket yang datang</label><select id="' + i + '">' + d.paket.map(function (p, n) { return '<option value="' + n + '">' + aman(p[0]) + "</option>"; }).join("") + '</select><p role="status"></p>';
    var ol = el.querySelector("ol"), s = el.querySelector("select");
    function cek() {
      var p = d.paket[s.value], k = -1; A.some(function (a, n) { if (p[1].indexOf(a[1]) === 0 && (!a[2] || a[2] === p[2])) { k = n; return true; } });
      ol.innerHTML = A.map(function (a, n) { return '<li class="' + (n === k ? "kena" : "") + '">' + aman(a[0]) + (n ? ' <button type="button" class="kb-tombol kb-tombol-sepi" data-n="' + n + '" aria-label="Naikkan aturan ' + (n + 1) + '">↑ Naik</button>' : "") + "</li>"; }).join("");
      ol.querySelectorAll("button").forEach(function (b) { b.onclick = function () { var n = +b.dataset.n; A.splice(n - 1, 0, A.splice(n, 1)[0]); cek(); }; });
      el.querySelector("[role=status]").textContent = k < 0 ? "Tidak ada aturan yang cocok. Paket DITERIMA (bawaan MikroTik)." : "Aturan " + (k + 1) + " cocok lebih dulu. Paket " + (A[k][3] === "accept" ? "DITERIMA." : "DIBUANG.");
    }
    s.onchange = cek; cek();
  };

  ALAT.bandwidth = function (el) {
    var U = [["Guru", 8, 15, 1, 15], ["Lab", 8, 20, 4, 20], ["Tamu", 2, 5, 8, 5]], K = ["Jaminan (limit-at)", "Batas (max-limit)", "Prioritas (1 tertinggi)", "Permintaan"];
    el.innerHTML = '<h3>Coba: bagi bandwidth 20 Mbps</h3><p>Satuan Mbps. Jaminan dipenuhi dulu, lalu sisanya dibagikan menurut prioritas.</p>' + U.map(function (u, a) { return "<p><b>" + u[0] + '</b></p><div class="kb-kisi">' + K.map(function (k, b) { return '<div><label for="bw-' + a + b + '">' + k + '</label><input type="number" min="' + (b === 2 ? 1 : 0) + '" max="' + (b === 2 ? 8 : 50) + '" id="bw-' + a + b + '" value="' + u[b + 1] + '"></div>'; }).join("") + "</div>"; }).join("") + '<div class="kb-tabel"><table></table></div><p role="status"></p>';
    function hitung() {
      var v = U.map(function (u, a) { return K.map(function (k, b) { return Math.max(0, +el.querySelector("#bw-" + a + b).value || 0); }); }), h, sisa = 20, jam = v.reduce(function (t, x) { return t + x[0]; }, 0), st = el.querySelector("[role=status]");
      if (jam > 20) { st.textContent = "Jumlah jaminan " + jam + " Mbps melebihi 20 Mbps. Jaminan seperti ini tidak bisa dipenuhi."; el.querySelector("table").innerHTML = ""; return; }
      if (v.some(function (x) { return x[0] > x[1]; })) { st.textContent = "Jaminan tidak boleh lebih besar daripada batas."; el.querySelector("table").innerHTML = ""; return; }
      h = v.map(function (x) { var d = Math.min(x[0], x[3]); sisa -= d; return d; });
      [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (p) { for (var z = 0; z < 60 && sisa > 1e-6; z++) { var w = v.map(function (x, i) { return i; }).filter(function (i) { return v[i][2] === p && h[i] < Math.min(v[i][1], v[i][3]) - 1e-6; }); if (!w.length) break; var b = sisa / w.length; w.forEach(function (i) { var d = Math.min(b, Math.min(v[i][1], v[i][3]) - h[i]); h[i] += d; sisa -= d; }); } });
      el.querySelector("table").innerHTML = "<tr><th>Pengguna</th><th>Diterima</th></tr>" + U.map(function (u, i) { return "<tr><td>" + u[0] + "</td><td>" + (Math.round(h[i] * 10) / 10).toLocaleString("id-ID") + " Mbps</td></tr>"; }).join("");
      st.textContent = "Terpakai " + (Math.round((20 - sisa) * 10) / 10).toLocaleString("id-ID") + " dari 20 Mbps.";
    }
    el.querySelectorAll("input").forEach(function (n) { n.oninput = hitung; }); hitung();
  };

  ALAT.isp = function (el) {
    el.innerHTML = '<h3>Coba: dua jalur internet</h3><label for="is-m">Cara kerja</label><select id="is-m"><option value="f">Failover (ISP 1 utama)</option><option value="11">Load balancing PCC 1:1</option><option value="21">Load balancing PCC 2:1</option></select><div class="kb-tombol-baris"><button type="button" class="kb-tombol kb-tombol-sepi" data-i="0"></button><button type="button" class="kb-tombol kb-tombol-sepi" data-i="1"></button></div><div class="kb-tabel"><table></table></div><p role="status"></p>';
    var up = [true, true], m = el.querySelector("select"), B = el.querySelectorAll("button");
    function gambar() {
      var n = [0, 0], r = "", i, p; for (i = 0; i < 6; i++) { p = m.value === "f" ? 0 : m.value === "11" ? i % 2 : i % 3 === 2 ? 1 : 0; if (!up[p]) p = 1 - p; if (!up[p]) p = -1; else n[p]++; r += "<tr><td>Koneksi " + (i + 1) + "</td><td>" + (p < 0 ? "Gagal" : "ISP " + (p + 1)) + "</td></tr>"; }
      B.forEach(function (b, k) { b.textContent = "ISP " + (k + 1) + ": " + (up[k] ? "hidup" : "mati"); b.setAttribute("aria-pressed", up[k]); });
      el.querySelector("table").innerHTML = "<tr><th>Koneksi baru</th><th>Lewat</th></tr>" + r;
      el.querySelector("[role=status]").textContent = !up[0] && !up[1] ? "Kedua jalur mati. Internet terputus." : "ISP 1 membawa " + n[0] + " koneksi, ISP 2 membawa " + n[1] + " koneksi.";
    }
    B.forEach(function (b, k) { b.onclick = function () { up[k] = !up[k]; gambar(); }; }); m.onchange = gambar; gambar();
  };

  ALAT.redaman = function (el) {
    el.innerHTML = '<h3>Coba: hitung redaman fiber</h3><div class="kb-kisi">' + [["Daya pengirim (dBm)", 3], ["Panjang kabel (km)", 2], ["Jumlah konektor", 4], ["Jumlah sambungan splice", 3], ["Batas penerima (dBm)", -27]].map(function (f, i) { return '<div><label for="rd-' + i + '">' + f[0] + '</label><input id="rd-' + i + '" type="number" step="any" value="' + f[1] + '"></div>'; }).join("") + '</div><label for="rd-g">Panjang gelombang</label><select id="rd-g"><option value="0.35">1310 nm (0,35 dB/km)</option><option value="0.22">1550 nm (0,22 dB/km)</option></select><label for="rd-s">Splitter</label><select id="rd-s"><option value="0">Tanpa splitter</option><option value="3.7">1:2 (3,7 dB)</option><option value="7.3">1:4 (7,3 dB)</option><option value="10.5" selected>1:8 (10,5 dB)</option><option value="13.7">1:16 (13,7 dB)</option><option value="17.1">1:32 (17,1 dB)</option></select><p role="status"></p>';
    function f(n) { return (Math.round(n * 100) / 100).toLocaleString("id-ID"); }
    function hitung() {
      var v = [0, 1, 2, 3, 4].map(function (i) { return +el.querySelector("#rd-" + i).value || 0; }), g = +el.querySelector("#rd-g").value, s = +el.querySelector("#rd-s").value, k = v[1] * g, t = k + v[2] * 0.5 + v[3] * 0.1 + s, r = v[0] - t, m = r - v[4], st = el.querySelector("[role=status]");
      if (v[1] < 0 || v[2] < 0 || v[3] < 0) { st.textContent = "Panjang dan jumlah tidak boleh negatif."; return; }
      st.innerHTML = "Redaman: kabel " + f(k) + " + konektor " + f(v[2] * 0.5) + " + splice " + f(v[3] * 0.1) + " + splitter " + f(s) + " = " + f(t) + " dB.<br>Daya diterima: " + f(v[0]) + " − " + f(t) + " = " + f(r) + " dBm.<br>Cadangan: " + f(m) + " dB. " + (m < 0 ? "Sinyal terlalu lemah." : m < 3 ? "Bisa bekerja, tetapi cadangannya tipis." : "Aman.");
    }
    el.querySelectorAll("input,select").forEach(function (n) { n.oninput = hitung; }); hitung();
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
