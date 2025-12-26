# Threat Model

Dokumen ini menjelaskan model ancaman (threat model)
untuk sistem **Lokawarga**.

Threat model ini bertujuan untuk:

- memperjelas asumsi keamanan
- mengidentifikasi risiko utama
- menjelaskan mitigasi yang dilakukan
- menetapkan batasan tanggung jawab sistem

Dokumen ini melengkapi:

- `pii-claim.md`
- `data-flow.md`

---

## Ruang Lingkup

Threat model ini mencakup:

- Aplikasi Lokawarga (Web / PWA)
- Penyimpanan data lokal di perangkat pengurus
- Interaksi dengan server Lokawarga
- Integrasi OAuth dan backup pihak ketiga

Threat model ini **tidak mencakup**:

- Keamanan infrastruktur pihak ketiga
- Keamanan perangkat pengguna secara fisik
- Perilaku pengguna di luar aplikasi

---

## Aset yang Dilindungi

Lokawarga memprioritaskan perlindungan terhadap aset berikut:

1. **Data operasional komunitas**

   - data iuran
   - data kas
   - transaksi
   - laporan agregat

2. **Data akun pengurus**

   - identitas akun OAuth
   - status peran (admin / pengurus)

3. **Integritas sistem**
   - konsistensi perhitungan kas
   - keutuhan data lokal
   - keakuratan laporan

---

## Aset yang TIDAK Disimpan oleh Sistem

Sebagai keputusan desain,
Lokawarga **tidak menyimpan**:

- Data pribadi warga (PII)
- Identitas global individu warga
- Data lokasi presisi
- Profil perilaku warga

Dengan demikian,
sebagian besar risiko kebocoran PII
dihilangkan di tingkat arsitektur.

---

## Aktor Ancaman (Threat Actors)

### 1. Penyerang Jarak Jauh (Remote Attacker)

Contoh:

- eksploitasi server
- intercept traffic jaringan
- serangan API

**Risiko utama:**

- akses tidak sah ke server Lokawarga

**Dampak:**

- terbatas pada metadata non-PII
- tidak dapat mengakses data warga

---

### 2. Aplikasi atau Skrip Berbahaya di Perangkat

Contoh:

- malware
- browser extension berbahaya
- perangkat terinfeksi

**Risiko utama:**

- akses ke penyimpanan lokal

**Dampak:**

- berada di luar kendali Lokawarga
- mitigasi bergantung pada keamanan perangkat

---

### 3. Penyalahgunaan oleh Pengguna Sah

Contoh:

- pengurus membagikan data secara sengaja
- ekspor data tanpa pengamanan

**Risiko utama:**

- kebocoran data melalui tindakan sadar pengguna

**Dampak:**

- berada di luar kendali teknis Lokawarga

---

### 4. Penyedia Layanan Pihak Ketiga

Contoh:

- OAuth provider
- layanan penyimpanan cloud

**Risiko utama:**

- kebijakan atau insiden keamanan pihak ketiga

**Dampak:**

- dibatasi melalui prinsip least privilege
- berada di luar kontrol langsung Lokawarga

---

## Permukaan Serangan (Attack Surface)

### 1. Aplikasi Web / PWA

- potensi XSS
- potensi CSRF
- manipulasi local storage

**Mitigasi:**

- sanitasi input
- pembatasan dependensi
- kontrol origin dan CSP

---

### 2. Server Lokawarga

- endpoint autentikasi
- manajemen sesi

**Mitigasi:**

- minimisasi endpoint
- tidak menyimpan data warga
- pembatasan scope OAuth

---

### 3. Integrasi OAuth

- penyalahgunaan token
- scope berlebihan

**Mitigasi:**

- scope minimal
- token lifecycle terbatas
- tidak menyimpan data konten akun

---

### 4. Backup ke Akun Google Pengurus

- akses tidak sah ke akun Google
- kesalahan konfigurasi sharing

**Mitigasi:**

- backup bersifat opt-in
- kendali penuh di tangan pengurus
- Lokawarga tidak menyimpan salinan backup

---

## Ancaman yang TIDAK Ditangani

Lokawarga **secara eksplisit tidak menangani** ancaman berikut:

- Perangkat pengurus yang hilang atau dicuri
- Akun Google pengurus yang diretas
- Malware tingkat sistem operasi
- Social engineering terhadap pengurus
- Kesalahan pengguna dalam membagikan data

Ancaman ini berada di luar batas teknis sistem Lokawarga.

---

## Keputusan Keamanan Kunci

Beberapa keputusan desain utama untuk mitigasi risiko:

- Tidak ada database pusat untuk data warga
- Tidak ada analytics atau telemetry tersembunyi
- Tidak ada identifier global warga
- Tidak ada pelacakan lintas perangkat
- Tidak ada akses backend ke data lokal komunitas

---

## Residual Risk

Meskipun pendekatan local-first
secara signifikan mengurangi risiko kebocoran massal,
risiko residual tetap ada,
terutama yang berkaitan dengan:

- keamanan perangkat pengguna
- perilaku manusia
- layanan pihak ketiga

Risiko ini diterima secara sadar
sebagai bagian dari trade-off desain sistem.

---

## Penutup

Threat model ini mencerminkan pendekatan Lokawarga
yang berfokus pada:

- minimisasi data
- pembatasan tanggung jawab
- transparansi terhadap batasan sistem

Dokumen ini dimaksudkan sebagai referensi terbuka
dan dapat diperbarui seiring perkembangan sistem.
