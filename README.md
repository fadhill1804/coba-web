# Replika Desa Krambilsawit

Situs statis responsif dengan HTML, CSS, dan JavaScript tanpa instalasi dependency.

Jalankan dari direktori proyek:

```sh
python3 -m http.server 4173
```

Buka http://localhost:4173. Isi beranda, Tentang Desa, dan Potensi Desa berada langsung di satu `index.html`. Halaman Wisata Desa dan halaman cerita lokal masing-masing punya berkas HTML sendiri di folder `artikel/`. JavaScript di `src/effects.js` hanya mengatur menu, pergantian tampilan, dan carousel. Semua gambar situs tersimpan lokal di folder `images`.
