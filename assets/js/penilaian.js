/* penilaian.js — kirim nilai kuis dan tugas ke Google Sheets/Drive guru.
   Aktif hanya bila LAYANAN.url di data/kelas.js sudah diisi. Dimuat otomatis oleh master.js.
   Halaman kuis cukup memanggil: window.kbNilai?.(benar, total)
   Pilihan tambahan: kbNilai(benar, total, { kuis: "Benar/Salah", nama: "..." }) */
window.kbPenilaian = function (kelas, bab, ikon, esc) {
  "use strict";
  var url = window.LAYANAN && LAYANAN.url;
  if (!url) return;
  var no = String(bab.no), labelBab = "Bab " + (/^\d$/.test(no) ? "0" + no : no);
  var MAKS = 10 * 1024 * 1024, JENIS = ".jpg,.jpeg,.png,.webp,.pdf,.txt,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.pkt,.sb3";

  function siswa() { try { return JSON.parse(localStorage.getItem("master_siswa")) || {}; } catch (e) { return {}; } }
  function idBaru() { return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12); }
  function kirim(data) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 90000);
    // Tanpa header khusus supaya diterima Apps Script (permintaan sederhana, tanpa preflight).
    return fetch(url, { method: "POST", body: JSON.stringify(data), signal: c.signal })
      .then(function (r) { return r.json(); }).finally(function () { clearTimeout(t); });
  }

  function dialog(judul, atas, tombol, siapkanData, namaAwal) {
    var s = siswa(), id = idBaru(), d = document.createElement("dialog");
    d.className = "kb-dialog"; d.setAttribute("aria-label", judul);
    d.innerHTML = '<form><div class="kb-dialog-atas"><h2>' + esc(judul) + '</h2><button type="button" class="kb-ikon" data-tutup aria-label="Tutup">' + ikon("fa-xmark") + "</button></div>" + atas +
      '<label>Kode kelas <small>(dari guru)</small><input name="kode" maxlength="30" autocomplete="off"></label>' +
      '<div class="kb-siswa" hidden><label>Kelas<select name="tingkat"></select></label><label>Nama<select name="nama"></select></label></div>' +
      '<p class="kb-status" role="status"></p><button class="kb-tombol">' + esc(tombol) + "</button></form>";
    document.body.appendChild(d);
    var f = d.firstChild, status = f.querySelector(".kb-status"), b = f.querySelector(".kb-tombol");
    var kotak = f.querySelector(".kb-siswa"), kode = f.elements.kode, tingkat = f.elements.tingkat, nama = f.elements.nama, roster = null;
    kode.value = s.kode || "";
    // Daftar nama hanya diberikan server setelah kode kelas benar.
    function tampilkan(on) { kotak.hidden = !on; tingkat.required = nama.required = on; b.textContent = on ? tombol : "Lanjut"; }
    function isiNama() {
      var grup = {};
      roster.forEach(function (x, i) { if (x.kelas === tingkat.value) (grup[x.rombel] = grup[x.rombel] || []).push('<option value="' + i + '">' + esc(x.nama) + "</option>"); });
      var k = Object.keys(grup);
      nama.innerHTML = '<option value="">Pilih namamu</option>' + k.map(function (g) { return k.length > 1 ? '<optgroup label="' + esc(g) + '">' + grup[g].join("") + "</optgroup>" : grup[g].join(""); }).join("");
    }
    function pilihNama(n) {
      var i = roster.findIndex(function (x) { return x.kelas === tingkat.value && x.nama.toLowerCase() === String(n || "").trim().toLowerCase(); });
      if (i >= 0) nama.value = i;
    }
    function muatDaftar() {
      b.disabled = true; status.className = "kb-status"; status.textContent = "Memuat daftar nama…";
      return kirim({ aksi: "daftar", id: id, kode: kode.value.trim() }).then(function (r) {
        if (!r.ok || !r.siswa) throw galat(r.pesan || "Daftar nama belum tersedia.");
        roster = r.siswa;
        var ada = roster.map(function (x) { return x.kelas; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, c) { return a - c; });
        tingkat.innerHTML = '<option value="">Pilih kelas</option>' + ada.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("");
        var bawaan = s.kode && s.tingkat || (kelas.id.match(/\d+$/) || [""])[0];
        if (ada.indexOf(bawaan) >= 0) tingkat.value = bawaan;
        isiNama(); pilihNama(s.nama || namaAwal);
        tampilkan(true); b.disabled = false; status.textContent = "";
      }).catch(function (g) {
        b.disabled = false; status.className = "kb-status kb-gagal"; status.textContent = g.jelas ? g.message : "Gagal memuat nama. Periksa internet, lalu tekan Lanjut.";
      });
    }
    tampilkan(false);
    tingkat.onchange = isiNama;
    kode.oninput = function () { roster = null; tampilkan(false); };
    if (s.kode) muatDaftar();
    f.querySelector("[data-tutup]").onclick = function () { d.close(); };
    d.addEventListener("close", function () { d.remove(); });
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!roster) { muatDaftar(); return; }
      var saya = roster[nama.value], isian = { tingkat: tingkat.value, nama: saya.nama, rombel: saya.rombel, kode: kode.value.trim() };
      b.disabled = true; status.className = "kb-status"; status.textContent = "Mengirim… jangan tutup halaman ini.";
      Promise.resolve().then(function () { return siapkanData(f); }).then(function (data) {
        try { localStorage.setItem("master_siswa", JSON.stringify(isian)); } catch (x) {}
        return kirim(Object.assign({ id: id, kelas: kelas.nama }, isian, data));
      }).then(function (r) {
        if (!r.ok) { var g = new Error(r.pesan); g.jelas = true; throw g; }
        status.className = "kb-status kb-berhasil"; status.textContent = "Terkirim. Terima kasih!";
        b.type = "button"; b.disabled = false; b.textContent = "Tutup"; b.onclick = function () { d.close(); };
        d.dispatchEvent(new Event("terkirim"));
      }).catch(function (g) {
        b.disabled = false; b.textContent = "Coba lagi"; status.className = "kb-status kb-gagal";
        status.textContent = g.jelas ? g.message : "Gagal mengirim. Periksa internet, lalu tekan Coba lagi.";
      });
    };
    d.showModal();
    return d;
  }

  /* ---- Nilai kuis ---- */
  var bilah;
  window.kbNilai = function (benar, total, opsi) {
    opsi = opsi || {};
    if (bilah) bilah.remove();
    var nilai = Math.round(benar / total * 100), id = idBaru();
    var saya = bilah = document.createElement("div");
    saya.className = "kb-bilah"; saya.setAttribute("role", "status");
    saya.innerHTML = "<span>Nilai kuis: <b>" + nilai + '</b></span><button type="button" class="kb-tombol">Kirim ke guru</button><button type="button" class="kb-ikon" aria-label="Tutup">' + ikon("fa-xmark") + "</button>";
    saya.lastChild.onclick = function () { saya.remove(); };
    saya.querySelector(".kb-tombol").onclick = function () {
      var d = dialog("Kirim nilai kuis", '<p class="kb-ringkas"><b>' + nilai + "</b> " + benar + " dari " + total + " benar · " + esc(kelas.nama) + " · " + esc(labelBab) + (opsi.kuis ? " · " + esc(opsi.kuis) : "") + "</p>", "Kirim nilai", function () {
        return { id: id, aksi: "nilai", benar: benar, total: total, bab: labelBab + (opsi.kuis ? " " + opsi.kuis : "") };
      }, opsi.nama);
      d.addEventListener("terkirim", function () { saya.remove(); });
    };
    document.body.appendChild(saya);
  };

  /* ---- Tugas ---- */
  // Foto dikecilkan dulu: lebih hemat kuota, dan data lokasi pada foto ikut terhapus.
  function kecilkan(file) {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || !window.createImageBitmap) return Promise.resolve(file);
    return createImageBitmap(file, { imageOrientation: "from-image" }).then(function (g) {
      var k = Math.min(1, 1800 / Math.max(g.width, g.height)), c = document.createElement("canvas");
      c.width = Math.round(g.width * k); c.height = Math.round(g.height * k);
      var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(g, 0, 0, c.width, c.height);
      return new Promise(function (ok) { c.toBlob(function (h) { ok(h ? new File([h], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file); }, "image/jpeg", .85); });
    }).catch(function () { return file; });
  }
  function galat(p) { var g = new Error(p); g.jelas = true; return g; }
  function bacaBerkas(file) {
    if (JENIS.split(",").indexOf((file.name.match(/\.\w+$/) || [""])[0].toLowerCase()) < 0) throw galat("Jenis berkas tidak didukung. Pakai foto, PDF, Office, ZIP, PKT, atau SB3.");
    return kecilkan(file).then(function (k) {
      if (k.size > MAKS) throw galat("Berkas lebih dari 10 MB. Kecilkan dulu atau kirim tautan.");
      return new Promise(function (ok, gagal) {
        var r = new FileReader();
        r.onload = function () { ok({ nama: k.name, isi: r.result.slice(r.result.indexOf(",") + 1) }); };
        r.onerror = function () { gagal(galat("Berkas tidak bisa dibaca.")); };
        r.readAsDataURL(k);
      });
    });
  }
  function bukaTugas() {
    var perintah = [].concat(bab.tugas || bab.praktik || bab.proyek || []).join("; ");
    dialog("Kumpulkan tugas " + labelBab, (perintah ? '<p class="kb-perintah"><b>Tugas:</b> ' + esc(perintah) + "</p>" : "") +
      '<label>Berkas <small>(foto, PDF, Office, ZIP, PKT, SB3; maks. 10 MB)</small><input name="berkas" type="file" accept="' + JENIS + '"></label>' +
      '<label>atau tautan <small>(Google Drive, YouTube, Canva)</small><input name="tautan" type="url" pattern="https://.+" placeholder="https://"></label>' +
      '<label>Catatan <small>(boleh kosong)</small><textarea name="catatan" rows="2" maxlength="500"></textarea></label>', "Kirim tugas", function (f) {
        var file = f.elements.berkas.files[0], tautan = f.elements.tautan.value.trim();
        if (!file && !tautan) throw galat("Pilih berkas atau isi tautan dulu.");
        return Promise.resolve(file ? bacaBerkas(file) : null).then(function (b) {
          return { aksi: "tugas", bab: labelBab, berkas: b, tautan: tautan, catatan: f.elements.catatan.value };
        });
      });
  }
  var nav = document.querySelector(".kb-nav"), t = document.createElement("button");
  t.type = "button"; t.className = "kb-selesai kb-tugas"; t.innerHTML = ikon("fa-upload") + "<span>Kumpulkan tugas</span>";
  t.setAttribute("aria-label", "Kumpulkan tugas"); t.title = "Kumpulkan tugas"; t.onclick = bukaTugas;
  nav.insertBefore(t, nav.querySelector(".kb-selesai"));
};
