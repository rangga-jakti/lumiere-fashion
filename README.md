# Lumiere - Fashion Muslim Modern

Landing page fashion muslim modern dengan Next.js App Router dan Tailwind CSS.
Halaman tunggal berisi hero, koleksi produk dengan filter kategori, tentang,
testimoni, kontak WhatsApp, dan footer.

Live demo: https://lumiere-fashion-eta.vercel.app

## Fitur

- Hero section dengan animasi CSS
- Koleksi 8 produk dengan filter kategori (Gamis, Hijab, Tunik, Celana, Outer)
- Data produk terpusat di `lib/products.js`
- Testimoni pelanggan
- Form kontak yang membuka WhatsApp
- Responsif, mobile-first

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Tes dan Build

```bash
npm test
npm run lint
npm run build
```

Tes memakai `node:test` bawaan Node.js dan memeriksa data produk, filter
kategori, dan format harga di `lib/products.js`. CI di
`.github/workflows/ci.yml` menjalankan tes, lint, dan build pada setiap push
dan pull request.

## Struktur

- `app/` - layout dan halaman utama
- `components/` - Navbar, Hero, Collection, About, Testimonials, Contact, Footer
- `lib/products.js` - data produk, kategori, format harga, dan filter
- `tests/` - tes data produk

## License

MIT. Lihat file [LICENSE](LICENSE).
