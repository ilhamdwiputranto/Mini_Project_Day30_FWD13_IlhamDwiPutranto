# Mini Project React: DibiTech Marketplace

**Full Stack Web Development Bootcamp — Dibimbing.id**

- **Nama:** Ilham Dwi Putranto
- **Case Study:** Marketplace (`https://fakestoreapi.com`)
- **Repository GitHub:** [https://github.com/ilhamdwiputranto/dibitech-marketplace-react](https://github.com/ilhamdwiputranto/dibitech-marketplace-react)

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

1. Ekstrak file ZIP dan masuk ke direktori proyek:
   ```bash
   cd dibitech-marketplace-react
   ```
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
