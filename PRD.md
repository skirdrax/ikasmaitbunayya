# PRD: Optimasi Performa Foto & Penambahan Angkatan ke-4 — IKA SMAIT Bunayya

- **Target Situs:** `https://www.ika-smaitbunayya.web.id/`
- **Status:** Pembaruan & Optimasi (dari 3 angkatan menjadi 4 angkatan)
- **Komposisi Data Angkatan Baru:** 10 alumni (mengikuti pola struktur & template folder angkatan yang sudah ada)

---

## 1. Latar Belakang & Masalah

1. Saat ini direktori/halaman angkatan pada situs IKA SMAIT Bunayya memuat **3 angkatan**.
2. Memuat foto alumni terasa **sangat lambat** karena ukuran file foto kemungkinan masih besar (resolusi tinggi/belum terkompresi) dan/atau dimuat sekaligus tanpa _lazy loading_ / format modern.
3. Diperlukan penambahan **1 angkatan baru** berisi **10 orang** dengan struktur data dan tampilan yang konsisten mengikuti template folder angkatan eksisting.

---

## 2. Tujuan (Goals)

- Mempercepat waktu muat halaman dan galeri foto alumni secara signifikan.
- Menambahkan angkatan ke-4 (10 orang) secara rapi dan konsisten dengan struktur folder, aset, dan komponen UI yang sudah ada.
- Menjaga kompatibilitas penuh dengan _build_ dan _deployment_ situs saat ini.

---

## 3. Ruang Lingkup & Fitur Utama (MVP)

### A. Optimasi & Peringanan Foto

- **Kompresi & Ukuran Wajar:** Mengoptimalkan ukuran file foto alumni/galeri (menyesuaikan dimensi tampilan web dan kompresi yang terjaga ketajamannya) agar tidak membebani _bandwidth_ dan waktu muat.
- **Format & Pemuatan Efisien:** Menggunakan format yang ringan/modern bila didukung alur _build_ proyek serta menerapkan _lazy loading_ (`loading="lazy"`) dan dimensi lebar-tinggi yang jelas (`width`/`height` atau _aspect ratio_) agar tidak terjadi pergeseran tata letak (_layout shift_).
- **Konsistensi Path:** Memastikan _path_ atau impor aset foto tetap valid setelah proses optimasi/konversi.

### B. Penambahan 1 Angkatan Baru (10 Orang)

- **Acuan Template Folder:** Memeriksa langsung struktur folder, penamaan file, dan format data angkatan yang sudah ada di repositori/folder proyek sebagai acuan baku.
- **Data 10 Alumni:** Menambahkan 1 kelompok angkatan baru dengan tepat **10 orang**, lengkap dengan atribut/field sesuai template angkatan sebelumnya (misalnya: nama, foto, angkatan, peran/profesi/status, atau field lain yang dipakai komponen existing).
- **Integrasi Navigasi & Direktori:** Memastikan angkatan ke-4 muncul dan bisa diakses/difilter dengan benar pada halaman direktori/angkatan maupun peta sebaran/komponen terkait bila relevan.

---

## 4. Batasan (Non-Goals / Out of Scope)

- **Tidak** merombak desain utama, warna identitas, atau struktur navigasi besar situs di luar kebutuhan penambahan 1 angkatan dan optimasi foto.
- **Tidak** mengubah arsitektur _hosting_ atau konfigurasi domain/DNS yang sudah berjalan kecuali diperlukan untuk _build_ aset statis.
- **Tidak** menambahkan fitur backend/database baru yang tidak ada pada struktur proyek saat ini.

---

## 5. Pendekatan Teknis (Untuk Diperiksa di Kodebase)

1. **Audit Struktur & Aset:** Cek struktur folder data/komponen angkatan yang sudah ada serta ukuran file gambar terbesar di folder aset/publik.
2. **Standarisasi Template:** Samakan skema data, penamaan file gambar, dan _fallback_ foto (jika ada alumni yang belum memiliki foto) berdasarkan template folder angkatan yang ada.
3. **Verifikasi Build:** Pastikan proses _build_ proyek berjalan tanpa _error_ atau _broken image link_.

---

## 6. Kriteria Penerimaan (Acceptance Criteria)

- [ ] Struktur dan format data angkatan ke-4 mengikuti template folder angkatan yang sudah ada.
- [ ] Angkatan ke-4 menampilkan **10 orang** dengan data dan foto terpasang dengan benar.
- [ ] Ukuran file foto jauh lebih ringan dibanding kondisi awal dan pemuatan foto di halaman terasa lebih cepat.
- [ ] Tidak ada gambar pecah (_404_ / _broken image_) pada angkatan lama (3 angkatan) maupun angkatan baru (1 angkatan).
- [ ] Proyek berhasil di-_build_ tanpa _error_.

---

## 7. Data
