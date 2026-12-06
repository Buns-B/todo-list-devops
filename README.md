# To-Do List

![CI/CD](https://github.com/Buns-B/todo-list-devops/actions/workflows/ci.yml/badge.svg)

Aplikasi To-Do List berbasis web dengan tampilan bergaya Swiss minimalis. Proyek ini dibuat untuk UAS dengan fokus pada penerapan **DevOps**: repository GitHub, branch dan pull request, pengujian otomatis, serta deployment otomatis dengan GitHub Actions.

**Situs online:** https://buns-b.github.io/todo-list-devops/

## Identitas

| | |
|---|---|
| Mata kuliah | Rekayasa Perangkat Lunak |
| Dosen | Chairunnisa Ar Lamasitudju S.Kom., M.Pd |

### Anggota kelompok

| No | Nama | NIM |
|---|---|---|
| 1 | Muhammad Fadhlur Rahman | F5212520046 |
| 2 | Aura Qadriandhara | F5212520053 |
| 3 | Muhammad Rizky Al Ghifari | F5212520055 |
| 4 | Muh. Fikri Fachrezzi | F5212520056 |
| 5 | Sri Sucianti | F5212520062 |
| 6 | Dewa Anugrah Caesar | F5212520067 |
| 7 | Bayu Wasista | F5212520075 |

## Fitur

- Menambah tugas lengkap dengan nama, jam mulai, jam selesai, dan deskripsi.
- Mendukung tugas yang melewati tengah malam (misalnya 23:00 sampai 06:00), ditandai `(+1 hari)`.
- Menandai tugas selesai dengan kotak centang. Tugas yang selesai berubah abu-abu dan bisa di-uncheck.
- Mengedit tugas, dengan aturan validasi yang sama seperti saat menambah.
- Menghapus tugas dengan animasi.
- Daftar tugas tersimpan di `localStorage` browser, jadi tidak hilang saat halaman di-refresh.

## Teknologi

HTML, CSS, dan JavaScript murni (tanpa framework). Pengujian memakai test runner bawaan Node.js (`node:test`).

## Struktur proyek

| File | Fungsi |
|---|---|
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan |
| `script.js` | Logika aplikasi |
| `script.test.js`, `penyimpanan.test.js`, `hapus.test.js`, `edit.test.js` | Tes otomatis |
| `.github/workflows/ci.yml` | Workflow GitHub Actions (tes dan deployment) |

## Menjalankan tes

Pastikan Node.js sudah terpasang (disarankan versi 20 atau lebih baru), lalu jalankan di folder proyek:

```
node --test
```

Saat ini ada 37 tes yang mencakup validasi data, jam lintas tengah malam, penyimpanan, checklist, hapus, dan edit.

## Menjalankan aplikasi

Buka file `index.html` di browser. Tidak perlu instalasi apa pun.

## Alur DevOps (CI/CD)

Workflow ada di `.github/workflows/ci.yml` dan berjalan di GitHub Actions:

1. **Test**: berjalan pada setiap push ke `main` dan setiap pull request ke `main`. Tahap ini menjalankan `node --test`.
2. **Deploy**: berjalan hanya setelah tahap `test` lulus dan hanya pada push ke `main`. Tahap ini menyalin `index.html`, `style.css`, dan `script.js` ke folder `dist`, lalu mengirimnya ke GitHub Pages.

Jadi setiap perubahan yang digabung ke `main` akan otomatis tayang di situs online, dan perubahan yang tesnya gagal tidak akan dikirim.

## Alur kerja Git

Setiap fitur atau perbaikan dikerjakan di branch sendiri (misalnya `fitur-checklist`, `fitur-hapus`, `fitur-edit`, `perbaikan-jam-lintas-hari`). Tesnya ditulis lebih dulu, lalu kodenya, kemudian dikirim lewat pull request. Pull request baru digabung ke `main` setelah tes otomatis lulus.

## Keterbatasan

- Data hanya tersimpan di browser dan perangkat yang sama, jadi tidak tersinkron antar perangkat.
- Belum ada fitur login pengguna.
