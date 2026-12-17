# Mini Project React: DibiTech Marketplace (Day-30, Day-35, Day-40)

## **Live Demo Deployment: — Day 35**

## [https://dibitech-ilham-fwd13.vercel.app](https://dibitech-ilham-fwd13.vercel.app)

## **Laporan Optimasi Performa Web — Day 40 (Web Performance in Front End)**

**Laporan Performa:** [PERFORMANCE.md](./PERFORMANCE.md)

---

**Full Stack Web Development Bootcamp :**

- **Nama:** Ilham Dwi Putranto
- **Kelas:** Full-Stack Web Development
- **Assignment:** untuk Day-30, Day-35, dan Day-40 (Web Performance)
- **Case Study:** Marketplace (`https://fakestoreapi.com`)
- **GitHub:** [ilhamdwiputranto](https://github.com/ilhamdwiputranto)
- **Repository GitHub:** [https://github.com/ilhamdwiputranto/Mini_Project_Day30_FWD13_IlhamDwiPutranto](https://github.com/ilhamdwiputranto/Mini_Project_Day30_FWD13_IlhamDwiPutranto)
- **LinkedIn:** [Ilham Dwi Putranto](https://www.linkedin.com/in/ilham-dwi-putranto)

---

## Deskripsi Proyek

Aplikasi web frontend berbasis **React.js** dan **Tailwind CSS** yang merupakan iterasi lanjutan dari proyek _DibiTech Marketplace_. Pada versi ini, data statis telah dimigrasikan ke integrasi API penuh menggunakan **FakeStore API**, dilengkapi sistem **Authentication & Authorization** berbasis token, **Protected Routes**, **Pagination**, serta **CRUD Produk**.

---

## Daftar Library yang Digunakan

1. **React (`^19.0.0`) & React DOM (`^19.0.0`)** — Library utama untuk membangun antarmuka berbasis komponen (_component-based UI_).
2. **React Router DOM (`^7.1.1`)** — Menangani navigasi multi-halaman (_client-side routing_), parameter dinamis (`/products/:id`, `/users/:id`), dan proteksi rute (`ProtectedRoute`).
3. **Axios (`^1.7.9`)** — HTTP client untuk integrasi REST API dengan _request interceptor_ otomatis untuk menyisipkan `Bearer Token`.
4. **Tailwind CSS (`^3.4.17`)** — Utility-first CSS framework untuk styling responsif dan konsisten di desktop maupun mobile.
5. **Lucide React (`^0.468.0`)** — Koleksi ikon SVG modern yang ringan untuk elemen navigasi dan UI.
6. **Vite (`^6.0.5`)** — Build tool dan development server yang cepat.

---

## Fitur Utama

- **Katalog Produk (`Home`)**: Filter berdasarkan kategori, pencarian produk dengan _debounce_, serta paginasi berbasis query parameter.
- **Detail Produk (`ProductDetail`)**: Informasi lengkap produk, rating, tombol tambah ke keranjang, dan rekomendasi produk terkait.
- **Keranjang Belanja (`Cart`)**: Manajemen jumlah item, hapus item, ringkasan belanja, dan alur _checkout_.
- **Autentikasi & Pengguna (`Login`, `Register`, `UsersList`, `UserDetail`)**: Login/registrasi dan akses daftar pengguna terproteksi.
- **Seller Center (`ManageProducts`)**: Tambah, edit, filter, dan hapus produk.

---

## Struktur Folder

````text
├── docs/
│   ├── lighthouse-docs/
│   │   ├── desktop-after/         # Bukti audit Lighthouse Desktop sesudah optimasi (JSON & PNG)
│   │   ├── desktop-before/        # Bukti audit Lighthouse Desktop sebelum optimasi (JSON & PNG)
│   │   ├── gejala/                # Screenshot gejala performa, aksesibilitas, SEO & riwayat commit
│   │   ├── mobile-after/          # Bukti audit Lighthouse Mobile sesudah optimasi (JSON & PNG)
│   │   └── mobile-before/         # Bukti audit Lighthouse Mobile sebelum optimasi (JSON & PNG)
│   └── *.png                      # Kumpulan screenshot tampilan desktop & mobile aplikasi
├── public/
│   ├── images/
│   │   └── logo.png               # Aset gambar statis publik (logo aplikasi)
│   └── robots.txt                 # File konfigurasi crawling untuk optimasi SEO
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/
│   │   ├── Card.jsx               # Komponen kartu item produk beserta tombol tambah ke keranjang
│   │   ├── ErrorBoundary.jsx      # Komponen penangkap error runtime aplikasi
│   │   ├── FeaturedCard.jsx       # Komponen sorotan produk unggulan (rating tertinggi)
│   │   ├── Footer.jsx             # Komponen footer navigasi dan informasi hak cipta
│   │   ├── Header.jsx             # Komponen navbar responsif dengan indikator keranjang & status login
│   │   ├── Hero.jsx               # Komponen banner utama di halaman beranda
│   │   ├── Pagination.jsx         # Komponen navigasi perpindahan halaman (Prev/Next & nomor halaman)
│   │   └── ProtectedRoute.jsx     # Komponen pembungkus untuk membatasi akses halaman khusus user login
│   ├── context/
│   │   ├── AuthContext.jsx        # Manajemen state global autentikasi (login, register, logout, token)
│   │   └── CartContext.jsx        # Manajemen state global keranjang belanja & notifikasi toast
│   ├── pages/
│   │   ├── Cart.jsx               # Halaman keranjang belanja, pengaturan jumlah item, dan checkout
│   │   ├── Home.jsx               # Halaman utama katalog produk dengan filter kategori, pencarian & pagination
│   │   ├── Login.jsx              # Halaman form login pengguna untuk mendapatkan akses token
│   │   ├── ManageProducts.jsx     # Halaman Seller Center untuk CRUD produk (tambah, edit, hapus)
│   │   ├── NotFound.jsx           # Halaman fallback 404 untuk rute yang tidak ditemukan
│   │   ├── ProductDetail.jsx      # Halaman informasi detail produk beserta produk terkait
│   │   ├── Register.jsx           # Halaman pendaftaran akun baru dengan validasi form
│   │   ├── UserDetail.jsx         # Halaman detail profil user/pembeli (protected)
│   │   └── UsersList.jsx          # Halaman daftar user/pembeli dari API dengan pagination (protected)
│   ├── services/
│   │   └── api.js                 # Konfigurasi Axios, request interceptor token, dan fungsi endpoint API
│   ├── App.css
│   ├── App.jsx                    # Konfigurasi routing utama aplikasi (code splitting React.lazy & Suspense)
│   ├── index.css
│   └── main.jsx                   # Entry point aplikasi React dan pembungkus Provider (Router, Auth, Cart)
├── .env                           # Environment variable lokal (diabaikan oleh Git)
├── .env.example                   # Contoh template environment variable
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── PERFORMANCE.md                 # Laporan hasil audit dan optimasi performa web (Day 40)
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── vercel.json                    # Konfigurasi SPA rewrite untuk deployment di Vercel
└── vite.config.js                 # Konfigurasi build Vite & pemisahan manualChunks
---

## Fitur Utama & Tambahan

### 1. API Integration CRUD (Marketplace - FakeStore API)

- `GET /products` — Menampilkan daftar seluruh produk pada halaman utama.
- `GET /products/:id` — Halaman detail produk lengkap dengan rating, deskripsi, dan tombol tambah ke keranjang.
- `GET /products/categories` & `GET /products/category/:category` — Filter produk interaktif berdasarkan kategori.
- `POST /products`, `PUT /products/:id`, `DELETE /products/:id` — Halaman **Seller CRUD** (`/manage-products`) untuk menambah, mengubah, dan menghapus produk.

### 2. Authentication & Authorization (Bonus Milestone 2)

- **Login (`POST /auth/login`)**: Validasi kredensial dan penyimpanan JWT token ke `localStorage` melalui `AuthContext`.
- **Register (`POST /users`)**: Registrasi pengguna baru dengan validasi input sukses maupun gagal.
- **Protected Routes**: Halaman **Users Directory** (`/users`) dan **Detail User** (`/users/:id`) hanya dapat diakses jika pengguna sudah login dan memiliki token aktif.

### 3. Fitur Tambahan di Luar Requirement Utama

- **Pagination Dinamis**: Pembagian daftar produk (8 item/halaman) dan daftar user (6 item/halaman) dengan navigasi halaman interaktif.
- **Pencarian Produk Real-Time**: Filter judul produk secara instan pada halaman utama.
- **Shopping Cart State Management**: Fitur keranjang belanja persisten (`localStorage`) menggunakan React Context (`CartContext`).
- **Skeleton Loading & Error Handling**: Indikator pemuatan data yang halus dan penanganan error jaringan.

---

## Cara Menjalankan Project

1. Clone repository GitHub ini dan masuk ke direktori proyek:
   ```bash
   git clone https://github.com/ilhamdwiputranto/Mini_Project_Day30_FWD13_IlhamDwiPutranto.git
   cd Mini_Project_Day30_FWD13_IlhamDwiPutranto
````

2. Instal seluruh dependensi:
   ```bash
   npm install
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka browser pada alamat yang ditampilkan (umumnya `http://localhost:5173`).

### Kredensial Akun Demo untuk Login

- **Username:** `mor_2314`
- **Password:** `83r5^_`

### Environment Variable

Salin `.env.example` menjadi `.env` lalu atur variabel berikut:

```env
VITE_API_BASE_URL=https://fakestoreapi.com
```

---

## Tampilan Aplikasi (Screenshots)

### 1. Halaman Utama (Home)

|             Tampilan Desktop             |            Tampilan Mobile             |
| :--------------------------------------: | :------------------------------------: |
| ![Desktop Home](./docs/desktop-home.png) | ![Mobile Home](./docs/mobile-home.png) |

### 2. Autentikasi & Proteksi Rute (Register & Protected Route)

|            Halaman Register (Desktop)            |           Halaman Register (Mobile)            |
| :----------------------------------------------: | :--------------------------------------------: |
| ![Desktop Register](./docs/desktop-register.png) | ![Mobile Register](./docs/mobile-register.png) |

|             Protected Route (Desktop)              |             Protected Route (Mobile)             |
| :------------------------------------------------: | :----------------------------------------------: |
| ![Desktop Protected](./docs/desktop-protected.png) | ![Mobile Protected](./docs/mobile-protected.png) |

### 3. Detail Produk & Keranjang Belanja

|                   Detail Produk (Desktop)                    |                   Detail Produk (Mobile)                   |
| :----------------------------------------------------------: | :--------------------------------------------------------: |
| ![Desktop Detail Product](./docs/desktop-detail-product.png) | ![Mobile Detail Product](./docs/mobile-detail-product.png) |

|       Keranjang Belanja (Desktop)        |       Keranjang Belanja (Mobile)       |
| :--------------------------------------: | :------------------------------------: |
| ![Desktop Cart](./docs/desktop-cart.png) | ![Mobile Cart](./docs/mobile-cart.png) |

### 4. Manajemen Produk & Daftar Pengguna

|      Manage Products / Seller (Desktop)      |     Manage Products / Seller (Mobile)      |
| :------------------------------------------: | :----------------------------------------: |
| ![Desktop Seller](./docs/desktop-seller.png) | ![Mobile Seller](./docs/mobile-seller.png) |

|               Users List (Desktop)               |              Users List (Mobile)               |
| :----------------------------------------------: | :--------------------------------------------: |
| ![Desktop Userlist](./docs/desktop-userlist.png) | ![Mobile Userlist](./docs/mobile-userlist.png) |

### 5. Penanganan Kondisi Request (Error Handling & Retry)

|           Error Handling & Retry (Desktop)            |           Error Handling & Retry (Mobile)           |
| :---------------------------------------------------: | :-------------------------------------------------: |
| ![Desktop Error & Retry](./docs/desktop-skeleton.png) | ![Mobile Error & Retry](./docs/mobile-skeleton.png) |

### 6. Halaman 404 & Error Boundary

|            Halaman 404 (Desktop)            |           Halaman 404 (Mobile)            |
| :-----------------------------------------: | :---------------------------------------: |
| ![Desktop 404](./docs/desktop-notfound.png) | ![Mobile 404](./docs/mobile-notfound.png) |

|                  Error Boundary (Desktop)                   |                  Error Boundary (Mobile)                  |
| :---------------------------------------------------------: | :-------------------------------------------------------: |
| ![Desktop Error Boundary](./docs/desktop-errorboundary.png) | ![Mobile Error Boundary](./docs/mobile-errorboundary.png) |
