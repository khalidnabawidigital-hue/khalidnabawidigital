/* master.js — "cangkang" bersama semua halaman.
   Cukup pasang satu <script src="../../assets/js/master.js"></script> di akhir <body>.
   Kelas dan nomor bab dikenali OTOMATIS dari lokasi file, contoh: kelas/tlj11/bab5.html
   Isi roadmap & judul bab diatur di folder data/, bukan di file ini. */
(function () {
  "use strict";
  var ROOT = document.currentScript.src.replace(/assets\/js\/master\.js.*$/, "");
  var jalur = decodeURIComponent(location.pathname);
  var cocok = jalur.match(/\/kelas\/([^\/]+)\/(?:bab(\d+)\.html)?/);
  var params = new URLSearchParams(location.search);
  var halaman = document.body.dataset.halaman || (cocok && cocok[2] ? "bab" : "roadmap");
  var idKelas = cocok ? cocok[1] : params.get("kelas");
  var nomor = cocok && cocok[2] ? +cocok[2] : +params.get("bab") || 0;

  window.DATA_KELAS = {};

  function muat(src) {
    return new Promise(function (ok, gagal) {
      var s = document.createElement("script");
      s.src = ROOT + src; s.onload = ok;
      s.onerror = function () { gagal(new Error("Gagal memuat " + src)); };
      document.head.appendChild(s);
    });
  }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function ikon(n) { return '<i class="' + (/\s/.test(n) ? n : "fa-solid " + (n || "fa-book")) + '" aria-hidden="true"></i>'; }
  function daftar(x) { return Array.isArray(x) ? x : x ? [x] : []; }

  /* ---------- Bantuan data bab ---------- */
  function angka(b) { return parseInt(b.no, 10); }              // "7 & 8" -> 7
  function urlBab(id, b) {
    return b.tersedia ? ROOT + "kelas/" + id + "/bab" + angka(b) + ".html"
                      : ROOT + "belum-tersedia.html?kelas=" + id + "&bab=" + angka(b);
  }
  function urlKelas(id) { return ROOT + "kelas/" + id + "/index.html"; }

  /* ---------- Progres (tersimpan di perangkat siswa) ---------- */
  function progres(id) { try { return JSON.parse(localStorage.getItem("master_selesai_" + id)) || []; } catch (e) { return []; } }
  function tandai(id, n) {
    var p = progres(id), i = p.indexOf(n);
    if (i < 0) p.push(n); else p.splice(i, 1);
    try { localStorage.setItem("master_selesai_" + id, JSON.stringify(p)); } catch (e) {}
    return i < 0;
  }
  function selesai(id, d) {
    var p = progres(id);
    return d.bab.filter(function (b) { return b.tersedia && p.indexOf(angka(b)) >= 0; }).length;
  }

  /* ---------- Navigasi atas ---------- */
  function navigasi(kelas, data, bab) {
    var i = bab ? data.bab.indexOf(bab) : -1;
    var sebelum = data && data.bab[i - 1], sesudah = bab && data.bab[i + 1];
    function panah(b, arah) {
      if (!bab) return "";
      return b ? '<a class="kb-ikon kb-panah" href="' + urlBab(kelas.id, b) + '" aria-label="Bab ' + esc(b.no) + ": " + esc(b.judul) + '" title="Bab ' + esc(b.no) + " – " + esc(b.judul) + '">' + ikon("fa-chevron-" + arah) + "</a>"
               : '<span class="kb-ikon kb-panah" aria-hidden="true" data-mati>' + ikon("fa-chevron-" + arah) + "</span>";
    }
    var n = document.createElement("header");
    n.className = "kb-nav";
    n.innerHTML =
      '<a class="kb-logo" href="' + ROOT + 'index.html" aria-label="Beranda: semua kelas">' + ikon("fa-graduation-cap") + "</a>" +
      '<details class="kb-menu"><summary><span class="kb-elip">' + esc(kelas ? kelas.nama : IDENTITAS.situs) + "</span>" + ikon("fa-chevron-down") + "</summary><div class=\"kb-panel\">" +
        KELAS.map(function (k) {
          return '<a href="' + urlKelas(k.id) + '"' + (kelas && k.id === kelas.id ? ' aria-current="page"' : "") + ">" + ikon(k.ikon) + "<span>" + esc(k.nama) + "<small>" + esc(k.jenjang) + "</small></span></a>";
        }).join("") + "</div></details>" +
      (bab ? '<details class="kb-menu kb-menu-bab"><summary><span class="kb-elip">Bab ' + esc(bab.no) + '<span class="kb-lebar"> – ' + esc(bab.judul) + "</span></span>" + ikon("fa-chevron-down") + '</summary><div class="kb-panel">' +
        '<a href="' + urlKelas(kelas.id) + '">' + ikon("fa-map") + "<span>Roadmap kelas</span></a>" +
        data.bab.map(function (b) {
          return '<a href="' + urlBab(kelas.id, b) + '"' + (b === bab ? ' aria-current="page"' : "") + (b.tersedia ? "" : " data-kosong") + '><b class="kb-no">' + esc(b.no) + "</b><span>" + esc(b.judul) + (b.tersedia ? "" : "<small>Belum tersedia</small>") + "</span></a>";
        }).join("") + "</div></details>" : "") +
      '<span class="kb-dorong"></span>' + panah(sebelum, "left") + panah(sesudah, "right") +
      (bab && bab.tersedia ? '<button class="kb-selesai" type="button">' + ikon("fa-circle-check") + "<span></span></button>" : "") +
      '<button class="kb-ikon kb-tema" type="button" aria-label="Ganti mode terang/gelap"></button>';
    document.body.prepend(n);

    var tema = n.querySelector(".kb-tema");
    function gambarTema() { tema.innerHTML = ikon(MasterTema.baca() === "dark" ? "fa-sun" : "fa-moon"); }
    tema.onclick = function () { MasterTema.ganti(); gambarTema(); };
    gambarTema();

    var ts = n.querySelector(".kb-selesai");
    if (ts) {
      var tampil = function () {
        var ya = progres(kelas.id).indexOf(angka(bab)) >= 0;
        ts.setAttribute("aria-pressed", ya);
        ts.lastElementChild.textContent = ya ? "Selesai" : "Tandai selesai";
        ts.setAttribute("aria-label", ya ? "Bab sudah selesai, klik untuk membatalkan" : "Tandai bab ini selesai");
      };
      ts.onclick = function () { tandai(kelas.id, angka(bab)); tampil(); };
      tampil();
    }
    var menu = n.querySelectorAll("details");
    document.addEventListener("click", function (e) { menu.forEach(function (m) { if (!m.contains(e.target)) m.open = false; }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.forEach(function (m) { m.open = false; }); });
  }

  /* ---------- Kaki halaman ---------- */
  function kaki(kelas, data, bab) {
    if (document.body.hasAttribute("data-tanpa-kaki")) return;
    var i = bab ? data.bab.indexOf(bab) : -1, h = "";
    function kartu(b, teks, kls) {
      return b ? '<a class="' + kls + '" href="' + urlBab(kelas.id, b) + '"><small>' + teks + "</small><b>Bab " + esc(b.no) + " – " + esc(b.judul) + "</b></a>" : "<span></span>";
    }
    if (bab) h += '<nav class="kb-lanjut" aria-label="Pindah bab">' + kartu(data.bab[i - 1], "Sebelumnya", "kb-kiri") + kartu(data.bab[i + 1], "Selanjutnya", "kb-kanan") + "</nav>";
    h += '<div class="kb-kredit"><p><b>' + esc(IDENTITAS.sekolah) + "</b> · Tahun Ajaran " + esc(IDENTITAS.tahunAjaran) + "</p><p>" + (kelas ? esc(kelas.nama) + " · " : "") + "Guru pengampu: " + esc(IDENTITAS.guru) + "</p>" +
      (data && data.sumber ? "<p>" + esc(data.sumber) + "</p>" : "") + "</div>";
    var f = document.createElement("footer");
    f.className = "kb-kaki"; f.innerHTML = h;
    document.body.appendChild(f);
  }

  /* ---------- Rincian satu bab (dipakai roadmap & halaman belum tersedia) ---------- */
  var LABEL = [
    ["capaian", "Capaian pembelajaran"], ["manfaat", "Mengapa ini penting"], ["materi", "Materi"], ["kompetensi", "Kompetensi yang diperoleh"],
    ["praktik", "Praktik"], ["proyek", "Proyek"], ["output", "Output"], ["refleksi", "Refleksi"], ["kataKunci", "Kata kunci"]
  ];
  function rincian(b, lewati) {
    return '<dl class="kb-rinci">' + LABEL.filter(function (l) { return b[l[0]] && (lewati || []).indexOf(l[0]) < 0; }).map(function (l) {
      var v = b[l[0]];
      return "<div><dt>" + l[1] + "</dt><dd>" + (Array.isArray(v) ? "<ul>" + v.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : esc(v)) + "</dd></div>";
    }).join("") + "</dl>";
  }
  function meta(b) {
    return [b.pertemuan ? b.pertemuan + " pertemuan" : "", b.jp ? b.jp + " JP" : "", b.tingkat || ""].filter(Boolean).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
  }

  /* ---------- Halaman roadmap ---------- */
  function bagian(s) {
    var isi = "";
    if (s.tipe === "kartu") isi = '<div class="kb-grid">' + s.item.map(function (x) { return '<div class="kb-kartu">' + (x.ikon ? '<span class="kb-bulat">' + ikon(x.ikon) + "</span>" : "") + "<h3>" + esc(x.judul) + "</h3>" + (x.isi ? "<p>" + esc(x.isi) + "</p>" : "") + "</div>"; }).join("") + "</div>";
    if (s.tipe === "daftar") isi = '<ul class="kb-centang">' + s.item.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (s.tipe === "grup") isi = '<div class="kb-grid kb-grid-2">' + s.item.map(function (x) { return '<div class="kb-kartu"><h3>' + esc(x.judul) + '</h3><div class="kb-chip">' + x.isi.map(function (y) { return "<span>" + esc(y) + "</span>"; }).join("") + "</div></div>"; }).join("") + "</div>";
    if (s.tipe === "nilai") isi = '<div class="kb-nilai">' + s.item.map(function (x) { return "<div><span>" + esc(x.nama) + '</span><i style="--p:' + x.persen + '%"></i><b>' + x.persen + "%</b></div>"; }).join("") + "</div>";
    if (s.tipe === "kutipan") isi = '<blockquote class="kb-kutip"><p>' + esc(s.isi) + "</p>" + (s.oleh ? "<footer>" + esc(s.oleh) + "</footer>" : "") + "</blockquote>";
    return '<section class="kb-bagian"><h2>' + esc(s.judul) + "</h2>" + (s.sub ? '<p class="kb-sub">' + esc(s.sub) + "</p>" : "") + isi + "</section>";
  }
  function roadmap(kelas, d) {
    var ada = d.bab.filter(function (b) { return b.tersedia; });
    var p = progres(kelas.id), pertama = ada.find(function (b) { return p.indexOf(angka(b)) < 0; }) || ada[0];
    var bagianAtas = (d.bagian || []).filter(function (s) { return s.posisi === "atas"; });
    var bagianBawah = (d.bagian || []).filter(function (s) { return s.posisi !== "atas"; });
    var el = document.getElementById("kb-isi");
    document.title = "Roadmap " + kelas.nama + " | " + IDENTITAS.situs;
    var n = selesai(kelas.id, d), persen = ada.length ? Math.round(n / ada.length * 100) : 0;
    el.innerHTML =
      '<section class="kb-hero"><div class="kb-wadah"><p class="kb-label">' + esc(kelas.mapel) + " · " + esc(kelas.jenjang) + " · Tahun Ajaran " + esc(IDENTITAS.tahunAjaran) + "</p><h1>" + esc(d.judul || "Roadmap " + kelas.nama) + "</h1>" +
      '<p class="kb-lead">' + esc(d.deskripsi) + '</p><p class="kb-guru">' + ikon("fa-chalkboard-user") + " " + esc(IDENTITAS.guru) + "</p>" +
      '<div class="kb-aksi">' + (pertama ? '<a class="kb-tombol" href="' + urlBab(kelas.id, pertama) + '">' + (n ? "Lanjutkan" : "Mulai") + ": Bab " + esc(pertama.no) + "</a>" : "") + '<a class="kb-tombol kb-tombol-garis" href="#roadmap">Lihat semua bab</a></div>' +
      (d.statistik ? '<ul class="kb-stat">' + d.statistik.map(function (s) { return "<li><b>" + esc(s[0]) + "</b> " + esc(s[1]) + "</li>"; }).join("") + "</ul>" : "") +
      '</div></section><div class="kb-wadah">' + pengumuman(kelas.id) + bagianAtas.map(bagian).join("") +
      '<div id="roadmap" class="kb-progres"><span>Progres kamu: <b>' + n + " dari " + ada.length + ' bab</b> yang tersedia</span><i style="--p:' + persen + '%"></i></div>' +
      d.semester.map(function (s, i) {
        return '<section class="kb-bagian"><h2>' + esc(s.judul) + "</h2>" + (s.tema ? '<p class="kb-sub">' + esc(s.tema) + "</p>" : "") + '<ol class="kb-jalur">' +
          d.bab.filter(function (b) { return (b.semester || 1) === i + 1; }).map(function (b) {
            var beres = p.indexOf(angka(b)) >= 0 && b.tersedia;
            var ringkas = b.deskripsi || b.capaian || daftar(b.materi).join(", ");
            return '<li class="' + (b.tersedia ? "" : "kb-kosong ") + (beres ? "kb-beres" : "") + '"><span class="kb-simpul">' + esc(String(b.no).replace(/ & /, "–")) + '</span><div class="kb-bab"><div class="kb-bab-atas"><div>' +
              "<h3>" + ikon(b.ikon) + " " + esc(b.judul) + "</h3>" + (b.sub ? '<p class="kb-subjudul">' + esc(b.sub) + "</p>" : "") + "<p>" + esc(ringkas) + '</p><div class="kb-meta">' + meta(b) + (beres ? '<span class="kb-ok">Selesai</span>' : "") + "</div></div>" +
              '<a class="kb-tombol' + (b.tersedia ? "" : " kb-tombol-sepi") + '" href="' + urlBab(kelas.id, b) + '" aria-label="' + (b.tersedia ? "Buka materi" : "Materi belum tersedia") + " Bab " + esc(b.no) + '">' + (b.tersedia ? "Buka materi" : "Segera hadir") + "</a></div>" +
              "<details><summary>Rincian bab</summary>" + rincian(b, [b.deskripsi ? "" : b.capaian ? "capaian" : ""]) + "</details></div></li>";
          }).join("") + "</ol></section>";
      }).join("") + bagianBawah.map(bagian).join("") + "</div>";
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  /* ---------- Halaman "belum tersedia" ---------- */
  function belumAda(kelas, bab) {
    document.title = "Bab " + bab.no + " belum tersedia | " + kelas.nama;
    document.getElementById("kb-isi").innerHTML =
      '<section class="kb-hero"><div class="kb-wadah"><p class="kb-label">' + esc(kelas.nama) + " · Bab " + esc(bab.no) + "</p><h1>" + esc(bab.judul) + '</h1><p class="kb-lead">Materi bab ini belum tersedia. ' + esc(IDENTITAS.guru) + ' sedang menyiapkannya.</p><div class="kb-aksi"><a class="kb-tombol" href="' + urlKelas(kelas.id) + '">Kembali ke roadmap</a></div></div></section>' +
      '<div class="kb-wadah"><section class="kb-bagian"><h2>Yang akan dipelajari</h2>' + (bab.deskripsi ? '<p class="kb-sub">' + esc(bab.deskripsi) + "</p>" : "") + rincian(bab) + "</section></div>";
  }

  /* ---------- Pengumuman (data/pengumuman.js) ---------- */
  function hari(t) { var p = String(t).split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function pengumuman(id) {
    var kini = new Date(); kini.setHours(0, 0, 0, 0);
    var isi = (window.PENGUMUMAN || []).filter(function (x) {
      var untuk = daftar(x.kelas || "semua"), batas = x.tampilSampai || x.tenggat;
      return (untuk.indexOf("semua") >= 0 || (id && untuk.indexOf(id) >= 0)) && !(batas && hari(batas) < kini);
    }).sort(function (a, b) { return String(a.tenggat || "9").localeCompare(String(b.tenggat || "9")); });
    if (!isi.length) return "";
    return '<ul class="kb-umum" aria-label="Pengumuman">' + isi.map(function (x) {
      var t = "";
      if (x.tenggat) {
        var sisa = Math.round((hari(x.tenggat) - kini) / 864e5);
        t = '<p class="kb-tenggat">Tenggat: ' + hari(x.tenggat).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
          (sisa < 0 ? " (sudah lewat)" : sisa === 0 ? " (hari ini)" : sisa === 1 ? " (besok)" : " (" + sisa + " hari lagi)") + "</p>";
      }
      var l = x.tautan && (/^https?:/.test(x.tautan) ? x.tautan : ROOT + x.tautan);
      return "<li><div><h2>" + ikon("fa-bullhorn") + " " + esc(x.judul) + "</h2><p>" + esc(x.isi) + "</p>" + t + "</div>" + (l ? '<a class="kb-tombol" href="' + esc(l) + '">Buka</a>' : "") + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Portal semua kelas ---------- */
  function portal() {
    document.title = IDENTITAS.situs + " | " + IDENTITAS.sekolah;
    var jenjang = [];
    KELAS.forEach(function (k) { if (jenjang.indexOf(k.jenjang) < 0) jenjang.push(k.jenjang); });
    document.getElementById("kb-isi").innerHTML =
      '<section class="kb-hero"><div class="kb-wadah"><p class="kb-label">' + esc(IDENTITAS.sekolah) + " · Tahun Ajaran " + esc(IDENTITAS.tahunAjaran) + "</p><h1>Pilih kelasmu</h1><p class=\"kb-lead\">" + esc(IDENTITAS.deskripsi) + '</p><p class="kb-guru">' + ikon("fa-chalkboard-user") + " " + esc(IDENTITAS.guru) + "</p></div></section>" +
      '<div class="kb-wadah">' + pengumuman() + jenjang.map(function (j) {
        return '<section class="kb-bagian"><h2>' + esc(j) + '</h2><div class="kb-grid">' + KELAS.filter(function (k) { return k.jenjang === j; }).map(function (k) {
          var d = DATA_KELAS[k.id], ada = d.bab.filter(function (b) { return b.tersedia; }).length, n = selesai(k.id, d);
          return '<a class="kb-kartu kb-kelas" href="' + urlKelas(k.id) + '"><span class="kb-bulat">' + ikon(k.ikon) + "</span><h3>" + esc(k.nama) + "</h3><p>" + esc(k.mapel) + '</p><div class="kb-progres"><span>' + ada + " dari " + d.bab.length + " bab siap" + (n ? " · " + n + " selesai" : "") + '</span><i style="--p:' + (ada ? n / ada * 100 : 0) + '%"></i></div></a>';
        }).join("") + "</div></section>";
      }).join("") + "</div>";
  }

  /* ---------- Halaman bab: hero otomatis, tautan, dan kuis ---------- */
  function heroOtomatis(kelas, bab) {
    var h = document.getElementById("kb-hero");
    if (!h) return;
    h.className = "kb-hero";
    h.innerHTML = '<div class="kb-wadah"><p class="kb-label">' + esc(kelas.nama) + " · Bab " + esc(bab.no) + "</p><h1>" + esc(bab.judul) + '</h1><p class="kb-lead">' + esc(bab.deskripsi || bab.capaian || "") + "</p></div>";
    document.title = "Bab " + bab.no + " – " + bab.judul + " | " + kelas.nama;
  }
  // Tautan ke bab yang belum tersedia dialihkan ke halaman "belum tersedia", bukan error 404.
  function jagaTautan(kelas, d) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="bab"]');
      var m = a && a.getAttribute("href").match(/^bab(\d+)\.html/);
      if (!m) return;
      var b = d.bab.find(function (x) { return angka(x) === +m[1]; });
      if (b && !b.tersedia) a.href = urlBab(kelas.id, b);
    }, true);
  }
  function LAYANAN_AKTIF() { return !!(window.LAYANAN && LAYANAN.url); }
  function kuis(kelas, bab) {
    var soal = Array.prototype.slice.call(document.querySelectorAll(".kb-soal"));
    if (!soal.length) return;
    var jawab = {};
    soal.forEach(function (s, i) {
      s.querySelectorAll("ol > li").forEach(function (li, j) {
        var h = "abcdefgh"[j], b = document.createElement("button");
        b.type = "button"; b.className = "kb-opsi"; b.dataset.huruf = h; b.setAttribute("aria-pressed", "false");
        while (li.firstChild) b.appendChild(li.firstChild);
        li.appendChild(b);
        b.onclick = function () {
          jawab[i] = h;
          s.querySelectorAll(".kb-opsi").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        };
      });
    });
    var kotak = document.createElement("div");
    kotak.className = "kb-hasil";
    kotak.innerHTML = '<button type="button" class="kb-tombol">Periksa jawaban</button><p role="status"></p>';
    soal[soal.length - 1].after(kotak);
    var tombol = kotak.firstChild, pesan = kotak.lastChild;
    tombol.onclick = function () {
      if (tombol.dataset.selesai) { location.reload(); return; }
      var sisa = soal.length - Object.keys(jawab).length;
      if (sisa) { pesan.textContent = "Masih ada " + sisa + " soal yang belum dijawab."; return; }
      var benar = 0;
      soal.forEach(function (s, i) {
        var k = (s.dataset.jawaban || "").toLowerCase();
        if (jawab[i] === k) benar++;
        s.classList.add("kb-dinilai");
        s.querySelectorAll(".kb-opsi").forEach(function (b) {
          b.disabled = true;
          if (b.dataset.huruf === k) b.classList.add("kb-benar");
          else if (b.dataset.huruf === jawab[i]) b.classList.add("kb-salah");
        });
      });
      var nilai = Math.round(benar / soal.length * 100);
      pesan.innerHTML = "Nilai: <b>" + nilai + "</b> (" + benar + " dari " + soal.length + " benar)." + (LAYANAN_AKTIF() ? "" : " Tunjukkan atau screenshot hasil ini untuk guru.");
      if (window.kbNilai) window.kbNilai(benar, soal.length);
      tombol.dataset.selesai = "1"; tombol.textContent = "Ulangi kuis";
    };
  }

  /* ---------- Jalankan ---------- */
  muat("data/kelas.js").then(function () {
    // Pengumuman yang salah ketik tidak boleh membuat seluruh halaman gagal.
    if (halaman === "portal" || halaman === "roadmap") return muat("data/pengumuman.js").catch(console.error);
    if (halaman === "bab" && LAYANAN_AKTIF()) return muat("assets/js/penilaian.js").catch(console.error);
  }).then(function () {
    if (halaman === "portal") return Promise.all(KELAS.map(function (k) { return muat("data/" + k.id + ".js"); }));
    if (!KELAS.some(function (k) { return k.id === idKelas; })) throw new Error("Kelas '" + idKelas + "' belum terdaftar di data/kelas.js");
    return muat("data/" + idKelas + ".js");
  }).then(function () {
    var kelas = KELAS.find(function (k) { return k.id === idKelas; }), d = DATA_KELAS[idKelas];
    var bab = nomor && d ? d.bab.find(function (b) { return angka(b) === nomor; }) : null;
    if (halaman === "portal") { portal(); navigasi(); kaki(); return; }
    if (halaman === "belum") {
      if (!bab) { location.replace(urlKelas(idKelas)); return; }
      if (bab.tersedia) { location.replace(urlBab(idKelas, bab)); return; }
      belumAda(kelas, bab);
    } else if (halaman === "roadmap") roadmap(kelas, d);
    else {
      if (!bab) throw new Error("Bab " + nomor + " belum terdaftar di data/" + idKelas + ".js");
      heroOtomatis(kelas, bab); kuis(kelas, bab); jagaTautan(kelas, d);
    }
    navigasi(kelas, d, bab); kaki(kelas, d, bab);
    if (halaman === "bab" && window.kbPenilaian) window.kbPenilaian(kelas, bab, ikon, esc);
  }).catch(function (e) {
    console.error(e);
    var p = document.createElement("p");
    p.className = "kb-galat"; p.textContent = e.message + ". Periksa file di folder data/ (lihat PANDUAN.md).";
    document.body.prepend(p);
  });
})();
