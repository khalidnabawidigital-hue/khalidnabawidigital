/* tema.js — mode terang/gelap untuk SEMUA kelas. Dipasang di <head> agar layar tidak berkedip.
   Halaman materi lama punya cara masing-masing menyimpan tema; di sini semuanya disamakan. */
(function () {
  var KUNCI = "master_tema";
  var KUNCI_LAMA = ["theme", "ix_theme", "informatika8_theme", "tlj_bab3_theme"];
  var KUNCI_LAMA_JSON = ["tlj_bab4_theme", "tlj_bab5_theme"];
  var html = document.documentElement;

  function baca() {
    try { return localStorage.getItem(KUNCI) === "dark" ? "dark" : "light"; } catch (e) { return "light"; }
  }
  function terapkan(t) {
    try {
      localStorage.setItem(KUNCI, t);
      KUNCI_LAMA.forEach(function (k) { localStorage.setItem(k, t); });
      KUNCI_LAMA_JSON.forEach(function (k) { localStorage.setItem(k, JSON.stringify(t)); });
    } catch (e) {}
    html.classList.toggle("dark", t === "dark");
    html.setAttribute("data-theme", t);
    if (document.body) document.body.classList.toggle("light-mode", t === "light");
  }
  window.MasterTema = {
    baca: baca,
    ganti: function () { terapkan(baca() === "dark" ? "light" : "dark"); return baca(); }
  };
  terapkan(baca());
  new MutationObserver(function (_, o) {
    if (document.body) { o.disconnect(); document.body.classList.toggle("light-mode", baca() === "light"); }
  }).observe(html, { childList: true });
})();
