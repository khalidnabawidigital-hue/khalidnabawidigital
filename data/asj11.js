/* Data roadmap ASJ Kelas XI.
   MENAMBAH MATERI: buat file kelas/asj11/babN.html, lalu ubah  tersedia: false  menjadi  tersedia: true  pada bab itu.
   Panduan lengkap: PANDUAN.md */
DATA_KELAS["asj11"] = {
  judul: "Roadmap Pembelajaran Administrasi Sistem Jaringan (ASJ) Kelas XI",
  deskripsi: "Selama satu tahun ke depan, kita akan belajar bagaimana menjadi System Administrator yang mampu menginstal, mengelola, mengamankan, dan melakukan troubleshooting server berbasis Linux.",
  semester: [
    { judul: "Semester Ganjil", tema: "Membangun Fondasi SysAdmin" },
    { judul: "Semester Genap", tema: "Menjadi Administrator Server" }
  ],

  bab: [
    {
      no: 1,
      judul: "Mengenal Administrasi Sistem Jaringan",
      ikon: "fa-server",
      semester: 1,
      tersedia: true,
      materi: ["Apa itu Server?", "Tugas seorang System Administrator", "Peluang kerja di bidang IT", "Etika dan tanggung jawab Administrator"],
      output: "Siswa memahami dunia kerja seorang administrator sistem."
    },
    {
      no: 2,
      judul: "Hardware dan OS Server",
      ikon: "fa-microchip",
      semester: 1,
      tersedia: true,
      materi: ["Jenis & Spesifikasi Server", "Linux vs Windows Server", "Memilih Sistem Operasi"],
      praktik: "Mengenal perangkat server secara langsung."
    },
    {
      no: 3,
      judul: "Virtualisasi",
      ikon: "fa-cubes",
      semester: 1,
      tersedia: true,
      materi: ["Apa itu Virtual Machine?", "Oracle VirtualBox & VMware", "Membuat Virtual Machine"],
      praktik: "Membuat komputer virtual pertama."
    },
    {
      no: 4,
      judul: "Instalasi Ubuntu Server",
      ikon: "fa-compact-disc",
      semester: 1,
      tersedia: true,
      materi: ["Install Ubuntu Server", "Partisi Harddisk", "Konfigurasi Awal & Login"],
      praktik: "Instalasi Ubuntu Server sampai berhasil login CLI."
    },
    {
      no: 5,
      judul: "Linux Fundamental",
      ikon: "fa-terminal",
      semester: 1,
      tersedia: true,
      deskripsi: "Belajar menggunakan Terminal (Perintah Dasar).",
      materi: ["pwd", "ls", "cd", "mkdir", "cp", "mv", "rm", "nano", "cat", "touch"],
      praktik: "Mengelola file dan direktori melalui Terminal."
    },
    {
      no: 6,
      judul: "User dan Permission",
      ikon: "fa-users-gear",
      semester: 1,
      tersedia: false,
      materi: ["useradd", "groupadd", "chmod", "chown"],
      praktik: "Membuat banyak user dan mengatur hak akses (Read, Write, Execute)."
    },
    {
      no: "7 & 8",
      judul: "Package Management & Remote Server",
      ikon: "fa-box-open",
      semester: 1,
      tersedia: false,
      deskripsi: "Manajemen aplikasi dan kontrol jarak jauh.",
      materi: ["apt update", "apt install", "ssh", "putty"],
      praktik: "Install software & mengontrol server secara remote dari komputer host."
    },
    {
      no: 9,
      judul: "DHCP Server",
      ikon: "fa-address-card",
      semester: 2,
      tersedia: false,
      deskripsi: "Belajar membuat server yang memberikan IP Address secara otomatis ke klien.",
      praktik: "Komputer client mendapatkan IP otomatis dari server Linux kita."
    },
    {
      no: 10,
      judul: "DNS Server",
      ikon: "fa-globe",
      semester: 2,
      tersedia: false,
      deskripsi: "Menerjemahkan IP Address menjadi nama domain (misal: www.sekolahku.sch.id).",
      praktik: "Client dapat mengakses server menggunakan nama domain sendiri, bukan menghafal IP."
    },
    {
      no: "11 & 12",
      judul: "Web & Database Server",
      ikon: "fa-database",
      semester: 2,
      tersedia: false,
      deskripsi: "Membangun layanan hosting website dan menyimpan data pada tabel database.",
      materi: ["Apache", "PHP", "MariaDB"],
      praktik: "Website dinamis berhasil berjalan di server dan terhubung ke database."
    },
    {
      no: "13 & 14",
      judul: "FTP & Samba File Server",
      ikon: "fa-folder-tree",
      semester: 2,
      tersedia: false,
      materi: ["FTP: Upload/download file web ke server.", "Samba: Membuat folder sharing lintas OS."],
      praktik: "Komputer Windows client dapat membuka dan mentransfer file ke folder Linux."
    },
    {
      no: "15 & 16",
      judul: "Backup, Restore & Monitoring",
      ikon: "fa-gauge-high",
      semester: 2,
      tersedia: false,
      deskripsi: "Menjaga data tetap aman dan mengecek resource server (CPU, RAM, Storage) secara real-time.",
      praktik: "Mengetahui kondisi kesehatan server dan melakukan simulasi backup database."
    },
    {
      no: 17,
      judul: "Firewall Dasar",
      ikon: "fa-shield-halved",
      semester: 2,
      tersedia: false,
      materi: ["Allow", "Deny", "Ports"],
      praktik: "Mengamankan server dengan menutup port yang tidak digunakan (iptables / ufw)."
    },
    {
      no: 18,
      judul: "Final Project",
      sub: "Ujian Praktik Akhir Tahun: Integrasi Seluruh Layanan",
      ikon: "fa-trophy",
      semester: 2,
      tersedia: false,
      deskripsi: "Siswa akan membangun sebuah Production Server dari nol yang memiliki seluruh layanan berikut berjalan secara bersamaan.",
      materi: ["Ubuntu", "SSH", "DHCP", "DNS", "Apache", "PHP", "MariaDB", "FTP", "Samba", "Firewall"]
    }
  ],

  bagian: [
    { tipe: "kutipan", posisi: "atas", judul: "Tujuan Pembelajaran", isi: "Di akhir pembelajaran, setiap siswa diharapkan mampu membangun Server Sekolah secara mandiri yang menyediakan berbagai layanan jaringan." },
    { tipe: "daftar", judul: "Skill Setelah Lulus", sub: "Kompetensi yang siap dibawa ke dunia industri (PKL/Kerja).", item: ["Instalasi Ubuntu", "Administrasi Linux", "Terminal Linux", "Manajemen User", "Permission Linux", "SSH Remote", "DHCP Server", "DNS Server", "Web Server (Apache/PHP)", "Database (MariaDB)", "FTP & Samba Server", "Firewall Dasar", "Backup & Restore", "Troubleshooting Dasar"] },
    { tipe: "kartu", judul: "Aturan Belajar di Kelas", item: [
        { ikon: "fa-clock", judul: "Disiplin Waktu", isi: "Datang dan kumpulkan tugas tepat waktu sesuai jadwal." },
        { ikon: "fa-laptop", judul: "Bawa Perangkat", isi: "Wajib membawa laptop saat jadwal praktik di kelas." },
        { ikon: "fa-comments", judul: "Aktif & Diskusi", isi: "Jangan takut salah, berani bertanya jika mengalami error/kendala." },
        { ikon: "fa-shield-halved", judul: "Etika IT", isi: "Gunakan jaringan sekolah untuk belajar, bukan untuk meretas/hal negatif." },
        { ikon: "fa-bullseye", judul: "Fokus Praktik", isi: "Dilarang bermain game atau membuka sosmed saat jam pelajaran berlangsung." },
        { ikon: "fa-list-check", judul: "Tuntas Proyek", isi: "Setiap bab memiliki output praktik yang harus diselesaikan." }
      ] },
    { tipe: "kutipan", judul: "Pesan Dari Guru", isi: "Selama satu tahun ke depan, kita tidak hanya belajar teori. Kita akan belajar dengan praktik langsung seperti yang dilakukan seorang System Administrator di dunia kerja. Jangan takut melakukan kesalahan (error) saat mencoba, karena setiap error adalah bagian dari proses belajar (troubleshooting). Jika kalian tekun dan konsisten, di akhir tahun kalian akan mampu membangun server sendiri dan memiliki bekal yang bermanfaat untuk PKL, sertifikasi, maupun dunia kerja.", oleh: "Khalid Nabawi, S.Kom." }
  ]
};
