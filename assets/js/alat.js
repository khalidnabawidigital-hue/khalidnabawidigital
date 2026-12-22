/* alat.js — alat interaktif untuk halaman materi. Pakai: <div class="kb-alat" data-alat="biner"></div>
   Pilihan: biner, caesar, statistik, robot, privasi, tuts */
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

  ALAT.privasi = function (el) {
    var S = [["Foto kartu pelajar yang memuat nama, NIS, dan alamat", 0, "Kartu pelajar berisi data pribadi yang bisa dipakai orang lain untuk menyamar."], ["Hasil gambar buatanmu di pelajaran seni", 1, "Karya sendiri boleh dibagikan selama tidak memuat data pribadi."], ["Kode OTP yang masuk lewat SMS", 0, "OTP adalah kunci akun. Jangan diberikan kepada siapa pun, termasuk yang mengaku petugas."], ["Lokasi rumah secara langsung (live location) di status publik", 0, "Orang asing jadi tahu tempat tinggalmu dan kapan kamu berada di sana."], ["Rekomendasi buku yang kamu sukai", 1, "Informasi ini bermanfaat dan tidak membahayakan."], ["Foto teman yang sedang menangis, tanpa izinnya", 0, "Foto orang lain memerlukan izin, apalagi yang bisa mempermalukannya."], ["Kata sandi media sosial kepada sahabat", 0, "Kata sandi hanya untuk dirimu. Sahabat pun bisa tidak sengaja membocorkannya."], ["Pengumuman lomba dari akun resmi sekolah", 1, "Sumbernya resmi dan memang ditujukan untuk umum."]], i = 0, skor = 0;
    el.innerHTML = '<h3>Coba: boleh dibagikan atau tidak?</h3><p class="soal"></p><div class="kb-tombol-baris"><button type="button" class="kb-tombol" data-b="1">Boleh dibagikan</button><button type="button" class="kb-tombol" data-b="0">Jangan dibagikan</button><button type="button" class="kb-tombol kb-tombol-sepi" data-n hidden>Berikutnya</button></div><p role="status"></p>';
    var q = el.querySelector(".soal"), st = el.querySelector("[role=status]"), n = el.querySelector("[data-n]"), P = el.querySelectorAll("[data-b]");
    function tampil() { q.innerHTML = "<b>" + (i + 1) + " dari " + S.length + ":</b> " + S[i][0]; st.textContent = ""; n.hidden = true; P.forEach(function (b) { b.hidden = false; }); }
    P.forEach(function (b) { b.onclick = function () { var ok = +b.dataset.b === S[i][1]; if (ok) skor++; st.textContent = (ok ? "Tepat. " : "Belum tepat. ") + S[i][2]; P.forEach(function (x) { x.hidden = true; }); n.hidden = false; n.textContent = i < S.length - 1 ? "Berikutnya" : "Lihat hasil"; n.focus(); }; });
    n.onclick = function () { if (i >= S.length) { i = skor = 0; tampil(); return; } i++; if (i < S.length) { tampil(); return; } q.textContent = "Kamu tepat " + skor + " dari " + S.length + "."; st.textContent = skor === S.length ? "Kamu siap menjaga data pribadimu." : "Baca lagi bagian informasi pribadi, lalu coba ulang."; n.textContent = "Ulangi"; };
    tampil();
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
