/* Data roadmap TLJ Kelas XI.
   MENAMBAH MATERI: buat file kelas/tlj11/babN.html, lalu ubah  tersedia: false  menjadi  tersedia: true  pada bab itu.
   Panduan lengkap: PANDUAN.md */
DATA_KELAS["tlj11"] = {
  judul: "Roadmap Pembelajaran Teknik Layanan Jaringan Kelas XI",
  deskripsi: "Selama satu tahun ke depan, kita akan berproses dan belajar untuk menguasai keterampilan esensial di bidang jaringan komputer.",
  semester: [
    { judul: "Semester Ganjil", tema: "Membangun Dasar Jaringan Komputer" },
    { judul: "Semester Genap", tema: "Mulai Menjadi Teknisi Jaringan" }
  ],

  bab: [
    {
      no: 1,
      judul: "Pengenalan Teknik Layanan Jaringan",
      ikon: "fa-server",
      semester: 1,
      tersedia: true,
      materi: ["Profesi Network Engineer", "Peluang kerja bidang jaringan", "Keselamatan kerja di lab", "Etika penggunaan jaringan"],
      praktik: ["Mengenal perangkat laboratorium jaringan."]
    },
    {
      no: 2,
      judul: "Perangkat Jaringan",
      ikon: "fa-hard-drive",
      semester: 1,
      tersedia: true,
      materi: ["Router", "Switch", "Hub", "Access Point", "Modem", "Firewall", "NIC"],
      praktik: ["Mengidentifikasi fungsi setiap perangkat."]
    },
    {
      no: 3,
      judul: "Media Transmisi",
      ikon: "fa-ethernet",
      semester: 1,
      tersedia: true,
      materi: ["Kabel UTP & STP", "Fiber Optic", "Wireless"],
      praktik: ["Mengenali jenis kabel dan konektor."]
    },
    {
      no: 4,
      judul: "Pengkabelan Jaringan",
      ikon: "fa-plug",
      semester: 1,
      tersedia: true,
      materi: ["Standar T568A & T568B", "Straight Cable & Cross Cable"],
      praktik: ["Crimping kabel LAN.", "Pengujian menggunakan LAN Tester."]
    },
    {
      no: 5,
      judul: "Topologi Jaringan",
      ikon: "fa-diagram-project",
      semester: 1,
      tersedia: false,
      materi: ["Bus", "Star", "Ring", "Mesh", "Tree"],
      praktik: ["Mendesain topologi menggunakan Cisco Packet Tracer."]
    },
    {
      no: 6,
      judul: "Dasar TCP/IP",
      ikon: "fa-layer-group",
      semester: 1,
      tersedia: false,
      materi: ["OSI Layer", "TCP/IP", "IPv4", "IPv6 (Pengenalan)"],
      praktik: ["Analisis alur komunikasi data."]
    },
    {
      no: 7,
      judul: "IP Address dan Subnetting",
      ikon: "fa-calculator",
      semester: 1,
      tersedia: false,
      materi: ["IP Address", "Network ID", "Broadcast", "CIDR", "VLSM Dasar"],
      praktik: ["Menghitung subnetting."]
    },
    {
      no: 8,
      judul: "Konfigurasi Jaringan Dasar",
      ikon: "fa-sliders",
      semester: 1,
      tersedia: false,
      materi: ["Konfigurasi IP Address & Gateway", "DNS", "Ping & Tracert"],
      praktik: ["Menghubungkan dua komputer dalam satu jaringan."]
    },
    {
      no: 9,
      judul: "Switch Dasar",
      ikon: "fa-network-wired",
      semester: 2,
      tersedia: false,
      materi: ["Konfigurasi Switch", "MAC Address", "Port"],
      praktik: ["Konfigurasi switch dasar."]
    },
    {
      no: 10,
      judul: "Router Dasar",
      ikon: "fa-route",
      semester: 2,
      tersedia: false,
      materi: ["Fungsi Router", "Konfigurasi Interface", "Routing Dasar"],
      praktik: ["Menghubungkan dua jaringan berbeda."]
    },
    {
      no: 11,
      judul: "DHCP",
      ikon: "fa-address-card",
      semester: 2,
      tersedia: false,
      materi: ["Konsep DHCP", "DHCP Client", "DHCP Server"],
      praktik: ["Konfigurasi DHCP pada router."]
    },
    {
      no: 12,
      judul: "Wireless Network",
      ikon: "fa-wifi",
      semester: 2,
      tersedia: false,
      materi: ["Access Point", "SSID & Channel", "WPA2/WPA3"],
      praktik: ["Konfigurasi jaringan Wi-Fi."]
    },
    {
      no: 13,
      judul: "Network Sharing",
      ikon: "fa-folder-open",
      semester: 2,
      tersedia: false,
      materi: ["File Sharing", "Printer Sharing", "Sharing Folder"],
      praktik: ["Berbagi file antar komputer."]
    },
    {
      no: 14,
      judul: "Troubleshooting Dasar",
      ikon: "fa-screwdriver-wrench",
      semester: 2,
      tersedia: false,
      materi: ["Kabel putus", "IP conflict", "Gateway error", "DNS error"],
      praktik: ["Menemukan dan memperbaiki gangguan jaringan."]
    },
    {
      no: 15,
      judul: "Dokumentasi Jaringan",
      ikon: "fa-file-lines",
      semester: 2,
      tersedia: false,
      materi: ["Diagram jaringan", "Label perangkat", "Dokumentasi konfigurasi"],
      praktik: ["Membuat dokumentasi jaringan laboratorium."]
    },
    {
      no: 16,
      judul: "Simulasi",
      sub: "Proyek Akhir Semester",
      ikon: "fa-desktop",
      semester: 2,
      tersedia: false,
      deskripsi: "Merancang jaringan sekolah (Ruang Guru, TU, Lab, Perpustakaan).",
      praktik: ["Cisco Packet Tracer"]
    },
    {
      no: 17,
      judul: "Mini Project",
      sub: "Proyek Akhir Semester",
      ikon: "fa-people-group",
      semester: 2,
      tersedia: false,
      deskripsi: "Implementasi nyata: 1 Router, 1 Switch, PC, AP, DHCP, & Internet.",
      praktik: ["Kerja Kelompok (Lab)"]
    },
    {
      no: 18,
      judul: "Presentasi",
      sub: "Proyek Akhir Semester",
      ikon: "fa-person-chalkboard",
      semester: 2,
      tersedia: false,
      deskripsi: "Menjelaskan desain, demo konfigurasi, Q&A, dan Live Troubleshooting.",
      praktik: ["Ujian Praktik"]
    }
  ],

  bagian: [
    { tipe: "kartu", posisi: "atas", judul: "Menjadi Network Technician Handal", sub: "Tujuan utama belajar TLJ di kelas XI.", item: [
        { ikon: "fa-compass-drafting", judul: "Merancang Jaringan", isi: "Mampu merancang topologi jaringan komputer yang efisien dan sesuai kebutuhan." },
        { ikon: "fa-screwdriver-wrench", judul: "Instalasi Jaringan", isi: "Melakukan instalasi infrastruktur jaringan berbasis kabel (Wired) dan nirkabel (Wireless)." },
        { ikon: "fa-sliders", judul: "Konfigurasi Perangkat", isi: "Mengonfigurasi perangkat keras jaringan dasar seperti Router, Switch, dan Access Point." },
        { ikon: "fa-link", judul: "Konektivitas", isi: "Menghubungkan dan memastikan komunikasi antar komputer dalam sebuah jaringan berjalan lancar." },
        { ikon: "fa-bug", judul: "Troubleshooting Dasar", isi: "Mampu menganalisis, menemukan, dan memperbaiki masalah umum pada jaringan." },
        { ikon: "fa-stairs", judul: "Persiapan Kelas XII", isi: "Menyiapkan fondasi yang kuat untuk menghadapi materi jaringan tingkat lanjut di kelas XII." }
      ] },
    { tipe: "daftar", judul: "Kompetensi Lulusan", sub: "Setelah menyelesaikan kelas XI, siswa diharapkan memiliki kemampuan nyata (hard skills & soft skills) berikut:", item: ["Memahami konsep dasar jaringan komputer.", "Membuat kabel LAN (Straight/Cross) sesuai standar EIA/TIA.", "Menghitung dan mengalokasikan IP Address (Subnetting).", "Mampu menggunakan simulator jaringan Cisco Packet Tracer.", "Mengonfigurasi Switch dan Router (Basic Configuration).", "Membangun layanan DHCP Server.", "Mengelola dan mengamankan jaringan Wi-Fi.", "Melakukan troubleshooting masalah jaringan secara sistematis.", "Membuat dokumentasi topologi dan konfigurasi jaringan."] },
    { tipe: "grup", judul: "Software & Peralatan", item: [
        { judul: "Software Utama", isi: ["Cisco Packet Tracer", "WinBox"] },
        { judul: "Hardware & Peralatan Lab", isi: ["Router MikroTik", "Switch Managed", "Access Point", "Kabel UTP Cat5e/6", "Tang Crimping", "LAN Tester", "Laptop / PC Client"] }
      ] },
    { tipe: "nilai", judul: "Sistem Penilaian", sub: "Komponen evaluasi untuk mencapai ketuntasan belajar di kelas XI.", item: [
        { nama: "Sikap & Disiplin", persen: 20 },
        { nama: "Keaktifan", persen: 10 },
        { nama: "Tugas", persen: 20 },
        { nama: "Praktik (Lab)", persen: 30 },
        { nama: "Asesmen & Proyek", persen: 20 }
      ] },
    { tipe: "kutipan", judul: "Target Akhir Kelas XI", isi: "Pada akhir kelas XI, setiap siswa mampu merancang, membangun, mengonfigurasi, dan menguji jaringan komputer skala kecil menggunakan perangkat jaringan dasar, serta siap mempelajari materi lanjutan seperti VLAN, Routing Dinamis, NAT, Firewall, dan Manajemen Bandwidth di kelas XII." },
    { tipe: "kutipan", judul: "Pesan Dari Guru", isi: "Di kelas XI ini, kita akan membangun fondasi yang kuat. Kalian akan belajar mulai dari memasang kabel, menghubungkan komputer, mengonfigurasi router dan switch, hingga menyelesaikan masalah jaringan. Kemampuan inilah yang akan menjadi bekal untuk praktik kerja lapangan (PKL), sertifikasi, dan materi jaringan tingkat lanjut di kelas XII.", oleh: "Khalid Nabawi, S.Kom." }
  ]
};
