/* Data roadmap TLJ Kelas XII.
   MENAMBAH MATERI: buat file kelas/tlj12/babN.html, lalu ubah  tersedia: false  menjadi  tersedia: true  pada bab itu.
   Panduan lengkap: PANDUAN.md */
DATA_KELAS["tlj12"] = {
  judul: "Roadmap Pembelajaran Teknik Layanan Jaringan Kelas XII",
  deskripsi: "Selama satu tahun ke depan, kita akan belajar menjadi Network Engineer profesional.",
  semester: [
    { judul: "Semester Ganjil", tema: "Membangun Jaringan yang Andal" },
    { judul: "Semester Genap", tema: "Mengelola Jaringan Profesional" }
  ],

  bab: [
    {
      no: 1,
      judul: "Review Dasar Jaringan",
      ikon: "fa-layer-group",
      semester: 1,
      tersedia: true,
      materi: ["OSI Model & TCP/IP", "IPv4 & IPv6 (Pengenalan)", "Subnetting & CIDR", "VLSM"],
      praktik: "Menghitung subnetting dan Mendesain IP Address."
    },
    {
      no: 2,
      judul: "Perencanaan Topologi",
      ikon: "fa-diagram-project",
      semester: 1,
      tersedia: true,
      materi: ["Analisis kebutuhan", "Topologi jaringan", "Pemilihan perangkat", "Dokumentasi jaringan"],
      praktik: "Mendesain jaringan sekolah/perkantoran."
    },
    {
      no: 3,
      judul: "Switching",
      ikon: "fa-network-wired",
      semester: 1,
      tersedia: true,
      materi: ["Switch Managed", "VLAN", "Trunk", "Access Port"],
      praktik: "Konfigurasi VLAN & Komunikasi antar VLAN."
    },
    {
      no: 4,
      judul: "Inter VLAN Routing",
      ikon: "fa-shuffle",
      semester: 1,
      tersedia: true,
      materi: ["Router on a Stick", "Layer 3 Switching (Konsep)"],
      praktik: "Routing antar VLAN."
    },
    {
      no: 5,
      judul: "Static Routing",
      ikon: "fa-route",
      semester: 1,
      tersedia: true,
      materi: ["Konsep & Routing Table", "Default Route", "Konfigurasi Static Routing"]
    },
    {
      no: 6,
      judul: "Dynamic Routing",
      ikon: "fa-arrows-spin",
      semester: 1,
      tersedia: false,
      materi: ["RIP", "OSPF (Dasar)", "Routing otomatis antar jaringan"]
    },
    {
      no: 7,
      judul: "NAT dan Internet Gateway",
      ikon: "fa-globe",
      semester: 1,
      tersedia: false,
      materi: ["Static & Dynamic NAT", "PAT", "Internet Sharing"],
      praktik: "Simulasi akses internet."
    },
    {
      no: 8,
      judul: "Troubleshooting Routing",
      ikon: "fa-screwdriver-wrench",
      semester: 1,
      tersedia: false,
      materi: ["Analisis masalah", "Ping & Traceroute", "Route Table"],
      praktik: "Memperbaiki jaringan yang mengalami gangguan."
    },
    {
      no: 9,
      judul: "Wireless Network",
      ikon: "fa-wifi",
      semester: 2,
      tersedia: false,
      materi: ["Access Point & SSID", "Channel", "Keamanan Wi-Fi"],
      praktik: "Membangun jaringan Wi-Fi."
    },
    {
      no: 10,
      judul: "Firewall",
      ikon: "fa-shield-halved",
      semester: 2,
      tersedia: false,
      materi: ["Konsep & Filtering", "Port Management", "Membatasi akses jaringan"]
    },
    {
      no: 11,
      judul: "Proxy Server",
      ikon: "fa-filter",
      semester: 2,
      tersedia: false,
      materi: ["Fungsi & Filtering Web", "Cache", "Konfigurasi Proxy Server"]
    },
    {
      no: 12,
      judul: "Manajemen Bandwidth",
      ikon: "fa-gauge-high",
      semester: 2,
      tersedia: false,
      materi: ["QoS", "Queue & Simple Queue", "Prioritas trafik"],
      praktik: "Membagi bandwidth antar pengguna."
    },
    {
      no: 13,
      judul: "Load Balancing",
      ikon: "fa-scale-balanced",
      semester: 2,
      tersedia: false,
      materi: ["Konsep Multi ISP & Failover", "PCC (Pengenalan)", "Simulasi dua jalur internet"]
    },
    {
      no: 14,
      judul: "Network Monitoring",
      ikon: "fa-chart-line",
      semester: 2,
      tersedia: false,
      materi: ["Monitoring perangkat", "Monitoring trafik", "Memantau kondisi jaringan"]
    },
    {
      no: 15,
      judul: "Fiber Optic",
      ikon: "fa-lightbulb",
      semester: 2,
      tersedia: false,
      materi: ["Jenis kabel & Perangkat FO", "Penyambungan & Pengujian", "Demonstrasi / simulasi"]
    },
    {
      no: 16,
      judul: "Maintenance",
      ikon: "fa-toolbox",
      semester: 2,
      tersedia: false,
      materi: ["Diagram jaringan", "Backup konfigurasi", "Membuat dokumentasi"]
    },
    {
      no: "17 & 18",
      judul: "Project Based Learning & Uji Kompetensi",
      sub: "Puncak Pembelajaran",
      ikon: "fa-trophy",
      semester: 2,
      tersedia: false,
      deskripsi: "Siswa bekerja dalam kelompok membangun jaringan perusahaan sederhana yang mengintegrasikan seluruh materi pembelajaran.",
      materi: ["VLAN & Routing", "NAT & DHCP", "Wireless", "Firewall", "Bandwidth Mgt", "Dokumentasi"],
      output: ["Uji Kompetensi meliputi:", "Presentasi desain jaringan.", "Demonstrasi konfigurasi.", "Tanya jawab teknis.", "Penyelesaian troubleshooting dadakan."]
    }
  ],

  bagian: [
    { tipe: "kartu", posisi: "atas", judul: "Tujuan Pembelajaran", item: [
        { ikon: "fa-compass-drafting", judul: "Merancang", isi: "Merancang jaringan komputer sesuai dengan analisis kebutuhan." },
        { ikon: "fa-gears", judul: "Mengonfigurasi", isi: "Mengonfigurasi berbagai perangkat jaringan keras dan lunak." },
        { ikon: "fa-building", judul: "Membangun", isi: "Membangun jaringan skala kecil hingga menengah yang handal." },
        { ikon: "fa-shield-halved", judul: "Mengamankan", isi: "Mengamankan jaringan dari ancaman internal maupun eksternal." },
        { ikon: "fa-bug", judul: "Troubleshooting", isi: "Melakukan deteksi dan perbaikan masalah jaringan secara efisien." },
        { ikon: "fa-briefcase", judul: "Proyek Dunia Kerja", isi: "Menyelesaikan proyek jaringan riil sesuai kebutuhan industri." }
      ] },
    { tipe: "kutipan", posisi: "atas", judul: "Target Akhir Pembelajaran", isi: "Setiap siswa mampu membangun jaringan perusahaan sederhana menggunakan Router, Switch, Access Point, dan Server dengan konfigurasi yang baik dan aman." },
    { tipe: "daftar", judul: "Kompetensi Lulusan", sub: "Setelah menyelesaikan mata pelajaran ini, siswa diharapkan mampu:", item: ["Mendesain topologi jaringan.", "Melakukan subnetting (CIDR & VLSM).", "Mengonfigurasi VLAN, Static, dan Dynamic Routing.", "Mengonfigurasi NAT dan mengelola jaringan nirkabel.", "Menerapkan firewall dasar & mengelola bandwidth.", "Melakukan monitoring & troubleshooting jaringan.", "Menyusun dokumentasi jaringan sesuai standar."] },
    { tipe: "grup", judul: "Perangkat & Software", item: [
        { judul: "Software", isi: ["Cisco Packet Tracer", "MikroTik RouterOS / CHR", "WinBox", "VirtualBox"] },
        { judul: "Hardware", isi: ["Laptop / PC", "Router MikroTik", "Managed Switch", "Access Point", "UTP, RJ-45, LAN Tester"] }
      ] },
    { tipe: "nilai", judul: "Metode Penilaian", item: [
        { nama: "Sikap & Disiplin", persen: 20 },
        { nama: "Keaktifan", persen: 10 },
        { nama: "Tugas", persen: 20 },
        { nama: "Praktik Laboratorium", persen: 30 },
        { nama: "Asesmen & Proyek", persen: 20 }
      ] },
    { tipe: "kutipan", judul: "Visi Target Akhir Tahun", isi: "Di akhir pembelajaran, setiap siswa mampu merancang, mengonfigurasi, menguji, mendokumentasikan, dan melakukan troubleshooting sebuah jaringan komputer skala sekolah atau kantor kecil sesuai standar dasar dunia kerja.", oleh: "SMK Bisa! SMK Hebat!" }
  ]
};
