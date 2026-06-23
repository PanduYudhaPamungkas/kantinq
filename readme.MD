# 🍱 KantinQ - Microservices Canteen Ordering System

KantinQ adalah platform sistem informasi pemesanan makanan kantin digital yang dirancang khusus untuk memfasilitasi transaksi antara mahasiswa (Pembeli) dan pemilik warung kantin (Penjual).

Sistem ini tidak dibangun menggunakan arsitektur monolitik konvensional, melainkan mengimplementasikan arsitektur **Microservices** yang modern, tangguh, dan sangat skalabel.

## ✨ Fitur Unggulan

- **Arsitektur Microservices:** Memisahkan beban kerja ke dalam beberapa layanan independen.
- **Authentication Offloading:** Validasi keamanan (JWT) dipusatkan pada _API Gateway_, sehingga _backend service_ dapat fokus pada logika bisnis.
- **Dynamic Modifier System:** Penjual dapat membuat variasi menu dinamis (seperti "Level Pedas", "Pilihan Topping") layaknya aplikasi _food delivery_ modern.

---

## 🏗️ Arsitektur & Fungsi Microservices

Sistem KantinQ dipecah menjadi 4 komponen utama di sisi _Backend_:

### 1. 🚪 API Gateway (Port 3000)

Bertindak sebagai pintu masuk tunggal (_Single Entry Point_) untuk seluruh _request_ dari _Frontend_. Tugas utamanya adalah melakukan _routing_ dan **Authentication Offloading**, di mana Gateway akan mengekstrak, memvalidasi JWT, dan menyuntikkan ID/Role pengguna ke dalam _Header_ sebelum meneruskan _request_ ke _service_ terkait.

### 2. 👤 Service Users (Port 3001)

Layanan yang sepenuhnya menangani manajemen identitas. Berfungsi untuk melakukan pendaftaran akun, validasi _login_, pembuatan _JSON Web Token_ (JWT), pengelolaan _Refresh Token_ untuk sesi jangka panjang, serta manajemen profil pengguna.

### 3. 🍔 Service Menus (Port 8000)

Layanan yang mengelola katalog produk. Di sinilah logika kompleks mengenai pembuatan menu, pengelolaan status ketersediaan, serta pengikatan relasi _Many-to-Many_ antara menu dengan grup modifikasi/variasi pesanan (_modifier groups_) dijalankan.

### 4. 🛒 Service Orders (Port 3003)

Mesin transaksional utama KantinQ. Layanan ini menangani penciptaan pesanan (_checkout_), kalkulasi harga, pelacakan alur pesanan (_State Machine_: Pending -> Processing -> Ready to Pickup -> Completed/Cancelled), dan penyimpanan riwayat transaksi menggunakan teknik denormalisasi data.

---

## 📂 Struktur Folder

Berdasarkan arsitektur yang digunakan, repositori ini memuat seluruh layanan dalam satu _monorepo_ dengan struktur sebagai berikut:

```text
KANTINQ/
├── api-gateway/       # Express.js - Centralized Routing & Auth Middleware
├── frontend/          # React/Vite - Antarmuka Pengguna
├── service-menus/     # Laravel 11 - Katalog Menu & Modifikasi
├── service-orders/    # Node.js/Express & Sequelize - Transaksi Pesanan
├── service-users/     # Node.js/Express & Sequelize - Autentikasi & Profil
├── .gitignore         # Konfigurasi file yang diabaikan Git
└── readme.MD          # Dokumentasi repositori
```

---

## 🛠️ Tech Stack Dasar

- **Frontend:** React.js (Vite), Bootstrap
- **API Gateway:** Node.js, Express.js, HTTP-Proxy-Middleware
- **Backend Services:** Node.js (Express), PHP (Laravel)
- **Database:** MySQL (Database terpisah untuk tiap service)
- **ORM / Query Builder:** Sequelize (Node.js), Eloquent (Laravel)

---

## 🚀 Cara Menjalankan Aplikasi di Environtment Lokal

Karena proyek ini menggunakan arsitektur Microservices, Anda perlu menjalankan setiap komponen secara terpisah.

1. **Clone repositori ini:**
    ```bash
    git clone [https://github.com/username-anda/kantinq.git](https://github.com/username-anda/kantinq.git)
    cd kantinq
    ```
2. **Setup Database:**
   Buat 3 database MySQL yang terpisah (misal: `kantinq_users`, `kantinq_menus`, `kantinq_orders`).
3. **Install Dependencies & Jalankan Service:**
   Buka 5 terminal terpisah, arahkan masing-masing ke folder `api-gateway`, `service-users`, `service-menus`, `service-orders`, dan `frontend`.
    - Untuk project Node.js/React: jalankan `npm install` lalu `npm run dev` atau `npm start`.
    - Untuk project Laravel: jalankan `composer install`, sesuaikan `.env`, jalankan `php artisan migrate`, lalu `php artisan serve`.
