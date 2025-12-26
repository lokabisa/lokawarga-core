# PII & Data Protection Claim

Dokumen ini menjelaskan posisi dan klaim **Lokawarga** terkait perlindungan data pribadi (Personally Identifiable Information / PII).

Dokumen ini bersifat **teknis dan deklaratif**, bukan materi pemasaran.

---

## Ringkasan Klaim

**Lokawarga tidak mengumpulkan, memproses, atau menyimpan data pribadi warga secara terpusat.**

Seluruh data sensitif yang berkaitan dengan pengelolaan iuran dan kas warga
tersimpan **secara lokal** di perangkat pengelola RT dan tidak dikirim ke server Lokawarga.

Lokawarga hanya menyimpan **data akun pengurus** yang diperlukan untuk autentikasi, sinkronisasi terbatas, dan fitur pencadangan (backup).

---

## Definisi Data Pribadi (PII)

Dalam konteks dokumen ini, data pribadi mencakup, namun tidak terbatas pada:

- Nama warga
- Nomor Induk Kependudukan (NIK)
- Alamat rumah
- Nomor telepon warga
- Koordinat lokasi rumah
- Identitas unik individu warga yang dapat dilacak lintas sistem

---

## Data yang **TIDAK** Dikumpulkan oleh Lokawarga

Lokawarga secara desain **tidak memiliki skema, fitur, atau mekanisme** untuk mengumpulkan atau menyimpan:

- Identitas individu warga
- Informasi kependudukan
- Kontak personal warga
- Lokasi presisi rumah warga
- Profil perilaku individu warga

Tidak terdapat field PII warga di dalam skema data inti Lokawarga.

---

## Data yang Dikelola oleh Lokawarga

Lokawarga mengelola data **non-PII** yang bersifat operasional komunitas, seperti:

- Jenis iuran
- Nominal iuran
- Status pembayaran (tanpa identitas personal warga)
- Saldo kas
- Transaksi kas
- Laporan agregat komunitas

Identifikasi anggota, jika diperlukan, dilakukan menggunakan
**token lokal non-global**
yang hanya bermakna di perangkat pengelola RT
dan tidak memiliki arti di luar konteks lokal tersebut.

---

## Data Akun Pengurus (OAuth)

Untuk mendukung fitur sinkronisasi dan pencadangan, Lokawarga menyimpan **data akun pengurus** secara terbatas, meliputi:

- Identitas akun pengurus (misalnya ID akun OAuth)
- Informasi autentikasi yang diperlukan untuk mengakses layanan pihak ketiga
- Status peran (misalnya admin / pengurus)

Data ini **bukan data warga** dan hanya berkaitan dengan pengurus RT yang secara sadar menggunakan fitur tersebut.

Lokawarga **tidak mengakses, membaca, atau memproses** konten pribadi lain yang berada di akun pihak ketiga pengurus.

---

## Fitur Backup ke Akun Google Pengurus

Lokawarga menyediakan fitur **backup data lokal** ke akun Google milik pengurus dengan akses **admin**.

Karakteristik fitur ini:

- Backup bersifat **opsional dan berbasis persetujuan**
- Data yang dibackup adalah data operasional komunitas
  (kas, iuran, laporan)
- Data disimpan di akun Google pengurus,
  **bukan di server Lokawarga**
- Lokawarga tidak memiliki akses berkelanjutan
  terhadap data hasil backup tersebut

Pengelolaan, keamanan, dan penghapusan data backup sepenuhnya berada di bawah kendali pengurus RT dan penyedia layanan pihak ketiga terkait.

---

## Arsitektur Penyimpanan dan Sinkronisasi

- Data operasional utama disimpan **secara lokal** di perangkat pengelola RT.
- Lokawarga tidak menyediakan database pusat untuk data warga.
- Sinkronisasi data individu warga **tidak dilakukan**.

Jika sinkronisasi dilakukan, yang dikirim hanyalah:

- Data agregat
- Metadata non-PII
- Atau data terenkripsi untuk keperluan backup

---

## Telemetri dan Analitik

Lokawarga **tidak menggunakan**:

- Sistem pelacakan perilaku warga
- SDK iklan
- Pelacakan lintas aplikasi
- Fingerprinting perangkat

Tidak ada pengumpulan data penggunaan individu warga secara diam-diam ke pihak ketiga.

---

## Posisi Tanggung Jawab Data

- **Pengurus RT** bertindak sebagai pengendali data (data controller)
  atas data komunitas yang mereka kelola.
- **Lokawarga** bertindak sebagai penyedia alat (tool provider),
  bukan sebagai pengelola data warga.

Keputusan untuk mengaktifkan sinkronisasi, melakukan backup,
atau membagikan data sepenuhnya berada di tangan pengurus RT.

---

## Batasan Klaim

Klaim dalam dokumen ini **tidak mencakup**:

- Keamanan perangkat pengurus (misalnya perangkat hilang atau terinfeksi malware)
- Keamanan akun pihak ketiga milik pengurus (misalnya akun Google)
- Praktik di luar aplikasi Lokawarga
- Perilaku pengguna dalam membagikan data secara sadar

---

## Keterbukaan dan Audit

Walaupun Lokawarga merupakan produk privat dan digunakan di lingkungan produksi, kami membuka aspek-aspek yang relevan untuk audit keamanan dan perlindungan data, termasuk:

- Skema data
- Logika inti pengolahan data
- Dokumentasi alur data dan batasan sistem

Keterbukaan ini dimaksudkan untuk memungkinkan verifikasi independen terhadap klaim perlindungan data pribadi.

---

## Penutup

Lokawarga dirancang dengan prinsip bahwa
**data warga adalah milik komunitas, bukan platform**.

Pendekatan local-first, minimisasi data, dan keterbukaan selektif merupakan keputusan desain sadar untuk mengurangi risiko kebocoran data dan menjaga kepercayaan komunitas.
