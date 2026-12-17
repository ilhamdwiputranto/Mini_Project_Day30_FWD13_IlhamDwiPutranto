# Laporan Optimasi Performa Web — Day 40 (Web Performance in Front End)

- **Nama:** Ilham Dwi Putranto
- **Aplikasi:** DibiTech Marketplace
- **URL Deployment:** https://dibitech-ilham-fwd13.vercel.app/
- **Halaman yang diuji:** `/` (halaman utama / katalog produk)

---

## 1. Kondisi Awal

| Parameter    | Keterangan                                                             |
| :----------- | :--------------------------------------------------------------------- |
| Commit awal  | `26d78c8`                                                              |
| Commit akhir | `3147052`                                                              |
| Browser      | Google Chrome `159.0.8154.59`, mode Incognito                          |
| Perangkat    | Mobile (emulasi Moto G Power, Slow 4G) dan Desktop                     |
| Pengaturan   | Lighthouse Navigation: Performance, Accessibility, Best Practices, SEO |

Saya menjalankan audit mobile 3 kali sebelum optimasi dan 3 kali sesudahnya. File JSON dan screenshot-nya ada di folder `docs/lighthouse-docs/`.

#### Sebelum optimasi

|                                   before-1                                   |                                   before-2                                   |                                   before-3                                   |
| :--------------------------------------------------------------------------: | :--------------------------------------------------------------------------: | :--------------------------------------------------------------------------: |
| ![Mobile Before 1](./docs/lighthouse-docs/mobile-before/mobile-before-1.png) | ![Mobile Before 2](./docs/lighthouse-docs/mobile-before/mobile-before-2.png) | ![Mobile Before 3](./docs/lighthouse-docs/mobile-before/mobile-before-3.png) |

#### Sesudah optimasi

|                                  after-1                                  |                                  after-2                                  |                                  after-3                                  |
| :-----------------------------------------------------------------------: | :-----------------------------------------------------------------------: | :-----------------------------------------------------------------------: |
| ![Mobile After 1](./docs/lighthouse-docs/mobile-after/mobile-after-1.png) | ![Mobile After 2](./docs/lighthouse-docs/mobile-after/mobile-after-2.png) | ![Mobile After 3](./docs/lighthouse-docs/mobile-after/mobile-after-3.png) |

---

## 2. Masalah yang Saya Temukan

### Loading terasa berat

Ternyata semua halaman (Home, ProductDetail, Cart, Login, Register, ManageProducts, UsersList, UserDetail, NotFound) masuk ke satu bundle `/assets/index-*.js`. Sebagian di antaranya tidak terpakai saat halaman utama dibuka. Pada salah satu tangkapan layar audit awal, _main-thread work_ sempat menyentuh 6.7 detik dengan _JavaScript execution time_ 3.0 detik.

Selain itu, gambar produk dari `fakestoreapi.com` belum memakai WebP. Lighthouse memperkirakan bisa hemat sampai 1,699 KiB dari gambar saja.

|                                               Main Thread & Unused JS                                               |                                             Image Delivery & Insights                                              |
| :-----------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------: |
| <img src="./docs/lighthouse-docs/gejala/gejala-main-thread.png" alt="Gejala Main Thread & Unused JS" width="420" /> | <img src="./docs/lighthouse-docs/gejala/gejala-insights.png" alt="Gejala Image Delivery & Insights" width="420" /> |

### Layout loncat saat data masuk

`FeaturedCard` baru muncul setelah data dari API selesai dimuat, jadi section filter kategori di bawahnya ikut terdorong. Ini yang membuat CLS sampai 0.164. Gambar produk belum diberi `width` dan `height`.

<img src="./docs/lighthouse-docs/gejala/gejala-image-dimensions.png" alt="Gejala Dimensi Gambar" width="520" />

### Aksesibilitas

Ada beberapa teks yang kontrasnya kurang: rating, jumlah ulasan dan label Harga di `Card.jsx`.

Tombol Prev dan Next di `Pagination.jsx` juga tidak punya nama aksesibel di mobile, karena teksnya disembunyikan dengan `hidden sm:inline`.

|                                             Kontras Warna                                              |                                                 Tombol Pagination                                                 |
| :----------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------: |
| <img src="./docs/lighthouse-docs/gejala/gejala-contrast.png" alt="Gejala Kontras Warna" width="420" /> | <img src="./docs/lighthouse-docs/gejala/gejala-pagination-aria.png" alt="Gejala Tombol Pagination" width="420" /> |

### SEO

Belum ada meta description di `index.html`, dan `public/robots.txt` juga belum dibuat.

<img src="./docs/lighthouse-docs/gejala/gejala-seo.png" alt="Gejala SEO Meta Description & robots.txt" width="520" />

---

## 3. Yang Diperbaiki

| No  | File                               | Perubahan                                                                                                                                                                          | Tujuan                                                  |
| :-: | :--------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------ |
|  1  | `src/App.jsx`                      | 8 halaman selain Home di-load belakangan pakai `React.lazy()` dan `<Suspense>`                                                                                                     | Bundle awal lebih kecil, harapannya TBT akan ikut turun |
|  2  | `vite.config.js`                   | Memakai `manualChunks(id)` untuk memisahkan React dan React Router ke `vendor`, lalu `lucide-react` ke `icons`                                                                     | Caching di browser lebih efektif                        |
|  3  | `src/pages/Home.jsx`               | Filter kategori diberi `min-h-[120px] md:min-h-[72px]`, FeaturedCard diberi skeleton, grid produk memakai `[content-visibility:auto]`                                              | Layout tidak loncat dan beban render berkurang          |
|  4  | `Card.jsx` & `FeaturedCard.jsx`    | Gambar diberi `width`/`height`, lazy loading, `decoding="async"`, dan diubah ke WebP lewat `wsrv.nl`. Warna teks rating dan harga diganti ke `text-amber-700` dan `text-slate-600` | Gambar lebih ringan, CLS turun, kontras lebih baik      |
|  5  | `src/components/Pagination.jsx`    | Tambah `aria-label="Halaman sebelumnya"` dan `aria-label="Halaman berikutnya"`                                                                                                     | Tombol bisa dikenali screen reader                      |
|  6  | `public/robots.txt` & `index.html` | Buat `robots.txt` (`User-agent: *`, `Allow: /`), tambah meta description, dan preload `background-hero.webp`                                                                       | Perbaiki SEO dan percepat LCP                           |

---

## 4. Hasil Pengukuran (Mobile)

| Run               | Performance |    LCP     |    CLS     |     TBT     | Accessibility | Best Practices |   SEO   |
| :---------------- | :---------: | :--------: | :--------: | :---------: | :-----------: | :------------: | :-----: |
| before-1          |     81      |   3.6 s    |   0.154    |   200 ms    |      90       |      100       |   83    |
| before-2          |     84      |   3.5 s    |   0.164    |   100 ms    |      90       |      100       |   83    |
| before-3          |     84      |   3.1 s    |   0.164    |   170 ms    |      90       |      100       |   83    |
| **Median before** |   **84**    | **3.5 s**  | **0.164**  | **170 ms**  |    **90**     |    **100**     | **83**  |
| after-1           |     92      |   2.2 s    |   0.003    |   290 ms    |      100      |      100       |   100   |
| after-2           |     90      |   2.1 s    |   0.004    |   370 ms    |      100      |      100       |   100   |
| after-3           |     90      |   2.0 s    |   0.003    |   400 ms    |      100      |      100       |   100   |
| **Median after**  |   **90**    | **2.1 s**  | **0.003**  | **370 ms**  |    **100**    |    **100**     | **100** |
| **Selisih**       |   **+6**    | **-1.4 s** | **-0.161** | **+200 ms** |    **+10**    |     **0**      | **+17** |

---

## 5. Pengecekan Setelah Optimasi

1. **Fungsi.** Saya mencoba lagi alur utamanya: buka halaman utama, filter kategori (Electronics, Jewelery, dll.), cari produk, pindah halaman, buka detail produk di `/products/:id`, lalu masukkan ke keranjang. Semuanya masih jalan tanpa error, termasuk setelah pakai lazy loading dan proxy gambar.
2. **Aksesibilitas.** Saya sudah mengecek lagi kontras teks rating, harga, dan copyright, serta label tombol Prev/Next. Skor Accessibility di audit akhir sudah 100.
3. **SEO.** Meta description sudah terpasang dan https://dibitech-ilham-fwd13.vercel.app/robots.txt sudah valid serta terdeteksi. Skor SEO naik ke 100.

---

## 6. Kesimpulan

Secara umum hasilnya lebih baik. Median Performance naik dari 84 ke 90, LCP turun 1.4 detik, dan CLS hampir nol. Accessibility, Best Practices, dan SEO semuanya 100.

Yang belum berhasil adalah TBT, yang justru naik dari 170 ms ke 370 ms dan masih perlu ditelusuri lagi.

Skor Performance juga bisa berubah-ubah tiap kali audit, karena respons `fakestoreapi.com` tidak selalu sama cepat dan ada pengaruh beban CPU saat simulasi.

---

## 7. Cara Menjalankan

```bash
# 1. Clone repository
git clone https://github.com/ilhamdwiputranto/Mini_Project_Day30_FWD13_IlhamDwiPutranto.git
cd Mini_Project_Day30_FWD13_IlhamDwiPutranto

# 2. Install dependensi
npm install

# 3. Build produksi
npm run build

# 4. Preview lokal
npm run preview
```

Versi live: https://dibitech-ilham-fwd13.vercel.app/

---

Lihat seluruh perubahan kode: [Compare 26d78c8...3147052](https://github.com/ilhamdwiputranto/Mini_Project_Day30_FWD13_IlhamDwiPutranto/compare/26d78c8...3147052)

<img src="./docs/lighthouse-docs/gejala/commit-history.png" alt="Riwayat commit optimasi performa di GitHub" width="600" />
