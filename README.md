# Website Paket Outbound Malang

Website statis multi-halaman (HTML/CSS/JavaScript biasa, tanpa framework dan
tanpa proses build) untuk deploy ke **GitHub + Cloudflare Pages**.
Halaman utama sejajar dengan `index.html` di folder utama;
artikel berada di folder `artikel/` dan detail paket di folder `paket/`.

## Struktur

```text
index.html                  Beranda        ->  /
tentang.html                Tentang Kami   ->  /tentang
layanan.html                Layanan        ->  /layanan
galeri.html                 Galeri         ->  /galeri
blog.html                   Blog           ->  /blog
kontak.html                 Kontak         ->  /kontak
artikel/<slug>.html         6 artikel      ->  /artikel/<slug>
paket/<slug>.html           16 detail paket ->  /paket/<slug>
assets/style-*.css          semua gaya tampilan (nama ber-hash agar tidak kena cache lama)
assets/app-*.js             semua interaksi (menu, tab, FAQ, galeri, formulir WA)
img/blog/                   gambar artikel blog
img/layanan/                gambar layanan & detail paket
img/beranda/                gambar beranda
img/tentang/                gambar halaman tentang kami
img/galeri/                 gambar galeri
img/umum/                   gambar umum (logo, ikon, og image)
404.html                    halaman tidak ditemukan
_redirects, _headers        aturan Cloudflare Pages
robots.txt, sitemap.xml     SEO
```

Di komputer lokal file-nya `.html` dan bisa dibuka langsung. Di Cloudflare
Pages ekstensinya otomatis tidak dipakai: file `tentang.html` dilayani di
alamat bersih `/tentang`, dan alamat `/tentang.html` diarahkan ke sana.

## Cek di lokal

Klik dua kali `index.html` — menu, blog, dan artikel tetap bisa diklik
karena tautannya menunjuk ke file `.html` yang sejajar.

Atau pakai server lokal:

```bash
python3 -m http.server 8000
# buka http://localhost:8000  (halaman lain: /tentang.html /blog.html dst)
```

Catatan: alamat bersih tanpa `.html` (mis. `/tentang`) adalah fitur
Cloudflare Pages, jadi di server lokal biasa gunakan `/tentang.html`.

## Deploy: GitHub -> Cloudflare Pages

1. Buat repository baru di GitHub, lalu upload **isi folder ini**
   (bukan file ZIP-nya) ke repository tersebut.
2. Di Cloudflare: **Workers & Pages -> Create -> Pages -> Connect to Git**,
   pilih repository tadi.
3. Pengaturan build:
   - Framework preset: **None**
   - Build command: *(kosongkan)*
   - Build output directory: `/`
4. Klik **Save and Deploy**. Setiap kali repository di-push, Cloudflare
   Pages otomatis deploy ulang.

## Catatan

- Alamat kanonis di `sitemap.xml`, `robots.txt`, dan meta tiap halaman
  memakai `https://paketoutboundmalang.biz.id`. Kalau domain finalnya berbeda, ganti alamat itu
  di file-file tersebut.
- Tombol dan formulir WhatsApp mengarah ke 0822-1122-1909 (Alinda).
- Update berikutnya: ganti file yang berubah di repository, lalu push;
  Cloudflare Pages akan menerbitkan versi barunya otomatis.
