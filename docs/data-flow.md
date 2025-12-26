# Data Flow & Data Boundary

Dokumen ini menjelaskan alur data (data flow),
batasan sistem (data boundary),
dan keputusan desain terkait pengelolaan data
pada **Lokawarga**.

Dokumen ini dimaksudkan untuk:

- transparansi teknis
- audit independen
- klarifikasi klaim perlindungan data pribadi

---

## Tujuan Desain

Lokawarga dirancang dengan tujuan utama:

- Menghindari pengumpulan data pribadi warga secara terpusat
- Menjaga data komunitas tetap berada di perangkat pengelola RT
- Membatasi alur data keluar hanya pada konteks yang jelas dan disadari
- Meminimalkan permukaan risiko kebocoran data

---

## Komponen Sistem

### 1. Aplikasi Lokawarga (Web / PWA)

- Diakses melalui `app.lokawarga.id`
- Menyimpan data operasional secara lokal
- Menjadi sumber utama pengolahan data komunitas
- Tidak bergantung pada database pusat

Aplikasi mobile (Android / iOS), jika digunakan,
berfungsi sebagai pembungkus (wrapper)
dan **tidak menambahkan jalur data baru**.

---

### 2. Perangkat Pengelola RT

- Menyimpan seluruh data operasional komunitas
- Menjadi tempat pencatatan iuran dan kas
- Menjadi titik awal semua alur data

Lokawarga mengasumsikan perangkat ini
berada di bawah kendali pengurus RT.

---

### 3. Server Lokawarga

Server Lokawarga memiliki peran terbatas, yaitu:

- Autentikasi pengurus (OAuth)
- Manajemen sesi
- Metadata aplikasi non-PII
- Konfigurasi fitur

Server Lokawarga **tidak menyimpan data warga**
dan **tidak menyimpan data transaksi komunitas**.

---

### 4. Layanan Pihak Ketiga (Opsional)

Lokawarga dapat berinteraksi dengan layanan pihak ketiga
dalam konteks terbatas, misalnya:

- OAuth Provider (contoh: Google)
- Media penyimpanan akun pengurus (contoh: Google Drive)

Interaksi ini bersifat **opsional dan berbasis persetujuan**.

---

## Jenis Data dan Lokasinya

### A. Data Operasional Komunitas

Contoh:

- Data iuran
- Data kas
- Transaksi
- Laporan agregat

**Lokasi penyimpanan:**

- Perangkat pengelola RT (local storage)

**Dikirim ke server Lokawarga:**

- ❌ Tidak

---

### B. Data Warga (PII)

Contoh:

- Nama warga
- NIK
- Alamat
- Nomor telepon warga

**Status:**

- ❌ Tidak dikumpulkan
- ❌ Tidak disimpan
- ❌ Tidak diproses

---

### C. Data Akun Pengurus

Contoh:

- ID akun OAuth
- Peran (admin / pengurus)
- Metadata autentikasi

**Lokasi penyimpanan:**

- Server Lokawarga (terbatas)
- Perangkat pengurus (session)

**Tujuan:**

- Autentikasi
- Otorisasi
- Sinkronisasi terbatas

---

## Alur Data Utama

### 1. Pencatatan Iuran & Kas

```text
Pengurus RT
   ↓
Aplikasi Lokawarga (local)
   ↓
Penyimpanan Lokal
```

- Tidak ada pengiriman data ke server
- Tidak ada identitas warga
- Tidak ada pelacakan penggunaan

---

### 2. Autentikasi Pengurus (OAuth)

```text
Pengurus RT
   ↓
OAuth Provider (mis. Google)
   ↓
Server Lokawarga
```

- Digunakan hanya untuk pengurus
- Tidak melibatkan data warga
- Token digunakan sesuai kebutuhan autentikasi

---

### 3. Sinkronisasi Terbatas (Opsional)

```text
Aplikasi Lokawarga
   ↓
Server Lokawarga
```

Data yang mungkin dikirim:

- Metadata non-PII
- Data agregat
- Status sinkronisasi

Data yang tidak pernah dikirim:

- Data individu warga
- Data transaksi detail per warga

---

### 4. Backup ke Akun Google Pengurus (Opsional)

```text
Aplikasi Lokawarga
   ↓
Akun Google Pengurus (Admin)
```

Karakteristik:

- Dilakukan atas inisiatif pengurus
- Data disimpan di akun milik pengurus
- Lokawarga tidak memiliki akses berkelanjutan
- Lokawarga bukan penyedia storage backup

---

### 5. Ekspor Data (Manual)

```text
Aplikasi Lokawarga
   ↓
File (PDF / CSV / Image)
   ↓
Media pilihan pengurus (WhatsApp, email, dll)
```

- Dilakukan secara sadar oleh pengurus
- Di luar kendali Lokawarga setelah diekspor

---

### Alur Data yang TIDAK ADA

Lokawarga secara eksplisit tidak memiliki alur berikut:

- Pengiriman data warga ke server pusat
- Analitik perilaku individu
- Pelacakan lintas perangkat
- Pengumpulan lokasi perangkat
- Pelaporan crash otomatis dengan data pengguna

---

### Keputusan Keamanan Penting

- Tidak ada database pusat untuk data warga
- Tidak ada telemetry tersembunyi
- Tidak ada SDK iklan
- Tidak ada fingerprinting perangkat
- Tidak ada identifier global warga

---

### Batasan dan Asumsi

Dokumen ini mengasumsikan bahwa:

- Pengurus RT menjaga keamanan perangkat mereka
- Pengurus memahami implikasi berbagi data secara manual
- Keamanan akun pihak ketiga berada di luar kendali Lokawarga

---

### Penutup

Dengan pendekatan local-first dan minimisasi data, alur data Lokawarga dirancang untuk:

- mengurangi risiko kebocoran data
- menjaga kedaulatan data komunitas
- memperjelas tanggung jawab antara platform dan pengguna

Dokumen ini melengkapi `pii-claim.md` dan menjadi dasar evaluasi keamanan sistem Lokawarga.
