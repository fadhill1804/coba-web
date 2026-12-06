const I = {
  logo: "/images/Lokgo.png",
  hero: "/images/DJI_20250820064528_0164_D-1.png",
  profile: "/images/Untitled-design-12.png",
  map: "/images/Screenshot-2025-07-23-002957.png",
  field: "/images/5.png",
  s1: "/images/3.png",
  s2: "/images/2.png",
  s3: "/images/4.png",
  horse: "/images/10.png",
  village: "/images/Screenshot-2025-08-21-165342.png",
  bow: "/images/FSS01855.png",
  goat: "/images/FSS01836.png",
  tofu: "/images/FSS01846.png",
};
const posts = [
  {
    slug: "psht-pandeyan-boyolali-menjadi-lentera-generasi-muda-melalui-bela-diri-dan-persaudaraan",
    title:
      "PSHT Pandeyan Boyolali Menjadi Lentera Generasi Muda Melalui Bela Diri dan Persaudaraan",
    excerpt:
      "Di tengah hamparan alam pedesaan yang asri, berdiri sebuah wadah yang tidak hanya menjadi tempat berlatih bela diri, tetapi juga membentuk karakter dan persaudaraan.",
    image: I.horse,
    body: [
      "Di tengah hamparan alam pedesaan yang asri, berdiri sebuah wadah yang tidak hanya menjadi tempat berlatih bela diri, tetapi juga membentuk karakter dan persaudaraan. Persaudaraan Setia Hati Terate (PSHT) di Desa Pandeyan menjadi ruang bagi generasi muda untuk belajar, tumbuh, dan saling menguatkan.",
      "Melalui latihan yang rutin, para anggota belajar disiplin, tanggung jawab, dan menghormati sesama. Nilai persaudaraan menjadi bekal penting dalam kehidupan bermasyarakat.",
      "PSHT Pandeyan terus menyalakan semangat generasi muda melalui bela diri dan persaudaraan.",
    ],
  },
  {
    slug: "desa-pandeyan-kampung-pandai-besi-yang-tangguh",
    title: "Desa Pandeyan : Kampung Pandai Besi yang Tangguh",
    excerpt:
      "Desa Pandeyan, yang terletak di Kecamatan Ngemplak, Kabupaten Boyolali, memiliki sejarah nama yang erat kaitannya dengan kehidupan masyarakat Jawa.",
    image: I.village,
    body: [
      "Desa Pandeyan, yang terletak di Kecamatan Ngemplak, Kabupaten Boyolali, memiliki sejarah nama yang erat kaitannya dengan kehidupan masyarakat Jawa di masa lampau. Nama Pandeyan berasal dari kata “pande”, yang dalam bahasa Jawa berarti “pandai besi”. Dalam tradisi penamaan desa di Jawa, sebuah wilayah kerap dinamai berdasarkan profesi utama atau kegiatan yang menonjol di tempat tersebut.",
      "Hal ini menunjukkan bahwa nama desa seringkali merefleksikan karakteristik dan keunikan masyarakat yang tinggal di dalamnya. Dahulu, wilayah Pandeyan dikenal sebagai sentra para pandai besi. Mereka menggunakan tungku, arang, dan palu untuk menempa besi menjadi berbagai alat yang sangat dibutuhkan dalam kehidupan sehari-hari, terutama alat-alat pertanian seperti cangkul, sabit, linggis, dan pisau.",
      "Karena itulah, desa yang menjadi tempat bermukimnya banyak pandai besi ini kemudian disebut Pandeyan, yang berarti “kampung atau tempat tinggal para pande.” Nilai ketekunan, keterampilan, serta kekuatan tercermin dalam karakter masyarakat Pandeyan yang tekun bekerja dan menjunjung tinggi semangat gotong royong.",
      "Tantangan dan Harapan ke Depan",
      "Desa Pandeyan, dengan sejarah dan budayanya yang kaya, berharap menjadi simbol kekayaan budaya Jawa yang patut dilestarikan dan dikembangkan.",
    ],
  },
  {
    slug: "osman-archery-melestarikan-panahan-tradisional-di-desa-pandeyan",
    title: "Osman Archery Melestarikan Panahan Tradisional di Desa Pandeyan",
    excerpt:
      "Di tengah gempuran olahraga modern, tradisi panahan masih bertahan di Desa Pandeyan melalui tangan Bapak Ugik Hernawan.",
    image: I.bow,
    body: [
      "Di tengah gempuran olahraga modern, tradisi panahan masih bertahan di Desa Pandeyan melalui tangan Bapak Ugik Hernawan. Melalui Osman Archery, keterampilan membuat perlengkapan panahan terus dirawat dan dikenalkan kepada masyarakat.",
      "Keberadaan Osman Archery memperlihatkan bahwa keterampilan membuat perlengkapan panahan masih melekat dalam kehidupan masyarakat desa. Dari rumah yang sederhana, karya Bapak Ugik hadir sebagai contoh bagaimana tradisi dapat berjalan seiring dengan inovasi, tanpa kehilangan jati diri.",
    ],
  },
];
const staff = [
  ["Dwi Purboyono, S.H.", "Kepala Desa Pandeyan", I.horse],
  ["Novi Astuti", "Sekretaris Desa", I.village],
  ["Fitri Nurcahyani", "Staf Administrasi", I.goat],
  ["Fitriatsani Nur S.", "Staf Administrasi", I.tofu],
  ["Lilia Nur hidayah, S.Sos", "Kepala Urusan Umum dan Perencanaan", I.goat],
  ["Prahita M. S.", "Kepala Urusan Keuangan", I.tofu],
  ["Subandi", "Kepala Seksi Pemerintahan", I.bow],
  ["Agung widodo", "Kepala Dusun I", I.village],
  ["Hananti, S.Kom.", "Kepala Dusun III", I.goat],
  ["Widodo Sujati", "Kepala Dusun IV", I.tofu],
];
const A_ABOUT = "/tentang-desa/",
  A_POT = "/potensi-desa-umkm/",
  A_POST = "/artikel/";
const arrow = '<span class="arrow">↗</span>';
const button = (text, href, light = false) =>
  `<a class="button ${light ? "light" : "dark"}" href="${href}">${text} ${arrow}</a>`;
const link = (text, href) =>
  `<a class="textlink" href="${href}">${text} ${arrow}</a>`;
function header() {
  return `<header class="header"><a href="/" class="brand"><img src="${I.logo}" alt="Desa Krambilsawit"></a><nav class="nav" id="nav"><a href="/">Home</a><div class="navdrop"><button id="about-toggle">About <span>⌄</span></button><div class="dropdown" id="dropdown"><a href="${A_ABOUT}">Tentang Desa</a><a href="${A_ABOUT}#perangkatdesa">Our Team</a></div></div><a href="${A_POT}">Potensi Desa</a><a href="${A_POST}">Artikel</a></nav><a class="social" aria-label="Instagram" href="https://www.instagram.com/desapandeyan_">◎</a><button class="hamb" id="hamb" aria-label="Toggle Menu">☰</button></header>`;
}
function footer() {
  return `<footer><div class="foot"><div><h2>Pandeyan Kreatif<br>Inovatif</h2><p>Website Resmi Pemerintah Desa Pandeyan</p></div><div class="footlinks"><a href="/">Home</a><a href="${A_ABOUT}">Tentang Desa</a><a href="${A_ABOUT}#perangkatdesa">Our Team</a><a href="${A_POT}">Potensi Desa</a><a href="${A_POST}">Artikel</a></div>${button("Contact Us", "https://wa.me/", true)}</div><div class="copyright">POWERED BY CERITA PANDEYAN</div></footer>`;
}
function intro(title, sub = "") {
  return `<section class="pageintro"><span>DESA PANDEYAN · BOYOLALI</span><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</section>`;
}
function cards(items = posts) {
  return `<div class="article-grid">${items.map((p, i) => `<article class="article-card"><a class="cardimage" href="${A_POST + p.slug}/"><img src="${p.image}" alt=""><span>0${i + 1}</span></a><div class="cardbody"><small>August 21, 2025　·　CERITA PANDEYAN</small><h3><a href="${A_POST + p.slug}/">${p.title}</a></h3><p>${p.excerpt}</p><a class="textlink" href="${A_POST + p.slug}/">Find More ${arrow}</a></div></article>`).join("")}</div>`;
}
function home() {
  return `<section class="hero" style="background-image:linear-gradient(90deg,rgba(9,20,14,.58),rgba(8,18,11,.18)),url('${I.hero}')"><div class="hero-text"><span>Selamat Datang di</span><h1>Desa <em>Pandeyan</em></h1><p>Desa Pandeyan memiliki karateristik lingkungan berupa dataran rendah dengan lingkungan kering. Pola penggunaan tanah di Desa Pandeyan sebagian besar tanahnya diperuntukkan untuk tanah pertanian sawah sedangkan sisanya merupakan tanah kering yang digunakan untuk bangunan dan fasilitas lainnya.</p><div class="actions"><a class="pill" href="#bagian1">Pelajari Lebih Lanjut <b>➜</b></a><a class="pill" href="${A_ABOUT}">Profil Desa <b>➜</b></a></div></div><a href="#bagian1" class="scrollhint">SCROLL UNTUK MENJELAJAHI ↓</a></section><section class="geo wrap" id="bagian1"><div class="geo-photo"><img src="${I.profile}" alt="Pemandangan Desa Pandeyan"><div class="photo-label">PANDEYAN<br><small>HARMONI SAWAH DAN PEMUKIMAN</small></div></div><div class="geo-copy"><span class="eyebrow">TENTANG DESA</span><h2>Kondisi<br><i>Geografis</i></h2><h3>Harmoni Sawah dan Pemukiman</h3><p>Desa Pandeyan memiliki karateristik lingkungan berupa dataran rendah dengan lingkungan kering. Pola penggunaan tanah di Desa Pandeyan sebagian besar tanahnya diperuntukkan untuk tanah pertanian sawah sedangkan sisanya merupakan tanah kering yang digunakan untuk bangunan dan fasilitas lainnya.</p>${link("Kenali Desa Pandeyan", A_ABOUT)}</div></section><section class="location"><div class="wrap loc-grid"><div><span class="eyebrow">BOYOLALI, JAWA TENGAH</span><h2>Letak<br><i>Geografis</i></h2><p>Desa Pandeyan terletak pada posisi pengembangan perkotaan dan lalu lintas Jama’ah Haji ke Asrama Haji Donohudan. Jalan Tol Solo-Kertosono dan Kereta api Bandara Adi Soemarmo–Stasiun Solo Balapan juga melintasi Desa Pandeyan.</p>${link("Pandeyan, Ngemplak, Boyolali", "https://maps.google.com/?q=Krambilsawit,+ngemplak,+boyolali")}</div><iframe title="Peta Desa Pandeyan" src="https://maps.google.com/maps?q=Krambilsawit%2C%20ngemplak%2C%20boyolali&z=13&output=embed" loading="lazy"></iframe></div></section><section class="stats wrap" id="profildesa"><span class="eyebrow">DATA DESA</span><h2>Statistik Warga <i>Pandeyan</i></h2><div class="stat-grid"><div class="stat mainstat"><span>Jumlah Penduduk</span><small>Berdasarkan data tahun 2024</small><strong>0</strong><label>JIWA</label></div><div class="stat"><span>Kepala Keluarga</span><strong>0</strong><label>KK</label></div><div class="stat"><span>Laki-Laki</span><strong>0</strong><label>JIWA</label></div><div class="stat"><span>Perempuan</span><strong>0</strong><label>JIWA</label></div></div></section><section class="team-teaser"><div class="wrap teaser-grid"><div><span class="eyebrow">MENGABDI UNTUK WARGA</span><h2>Aparatur<br><i>Pemerintahan Desa</i></h2><p>Semangat gotong royong dan komitmen tinggi senantiasa ditanamkan agar setiap kebutuhan warga dapat terpenuhi, serta keamanan, ketertiban, dan kesejahteraan desa tetap terjaga. Pengabdian ini dilakukan demi kemajuan Pandeyan.</p>${button("Lihat Selengkapnya", A_ABOUT + "#perangkatdesa")}</div><div class="team-feature"><img src="${I.horse}" alt="Aparatur Desa"><div><b>Dwi Purboyono, S.H.</b><span>Kepala Desa Pandeyan</span></div></div></div></section><section class="service"><div class="wrap service-grid"><div><span class="eyebrow">LAYANAN MASYARAKAT</span><h2>KINERJA untuk warga<br><i>KINERJA untuk Kemajuan!</i></h2><p>Setiap warga berhak mendapatkan informasi yang jelas dan menyampaikan aspirasi atau keluhan. Kami menyediakan saluran pengaduan untuk memastikan suara masyarakat didengar dan ditindaklanjuti.</p>${button("Sampaikan Aspirasi", "https://wa.me/", true)}</div><div class="carousel"><img id="carousel-img" src="${I.s1}" alt="Layanan masyarakat"><div class="slide-count"><span id="slide-number">01</span> <span>/ 04</span></div><div class="slide-buttons"><button id="prev" aria-label="Previous">←</button><button id="next" aria-label="Next">→</button></div></div></div></section><section class="articles wrap"><div class="section-head"><div><span class="eyebrow">KABAR & CERITA</span><h2>Baca Artikel <i>Kami!</i></h2></div>${link("Baca Selengkapnya", A_POST)}</div>${cards()}</section><section class="potential-home"><div class="wrap potential-grid"><div><span class="eyebrow">POTENSI DESA</span><h2>Kekuatan Kreatifitas<br><i>dan Inovasi Lokal</i></h2><p>Desa Pandeyan menyimpan beragam potensi yang menjadi sumber kekuatan dan kebanggaan masyarakat. Dari produk-produk kreatif UMKM, hasil pertanian, hingga acara dan tradisi yang diwariskan turun-temurun, semuanya menjadi cerminan semangat berkarya dan gotong royong warga. Potensi ini terus dikembangkan untuk meningkatkan kesejahteraan, memperkenalkan Pandeyan ke dunia luar, dan menjaga warisan budaya tetap hidup.</p>${button("Lihat Selengkapnya", A_POT)}</div><div class="potential-photo"><img src="${I.village}" alt="Potensi Desa"><img src="${I.horse}" alt="Kegiatan warga"></div></div></section>`;
}
function about() {
  let missions = [
      "Menyelenggarakan pemerintahan yang Transparan, Akuntabilitas, Partisipatif dan Responsif",
      "Membangun pertanian lahan kering dan pemanfaatan lahan tidur",
      "Meningkatkan dan memberdayakan para wanita dan pemuda",
      "Meningkatkan Komunitas dan Kualitas Home Industri",
      "Membangun sarana dan prasarana perdagangan",
      "Mendirikan Badan Usaha Milik Desa (BUMDes)",
    ],
    strategy = [
      "Melanjutkan berbagai program yang belum dicapai oleh Desa sebelumnya.",
      "Pengembangan sarana dan prasarana pendidikan dasar baik formal maupun informal.",
      "Penataan, pembangunan, rehabilitasi dan pemeliharaan sarana infrastruktur ekonomi, terutama jalan desa dan jaringan irigasi desa.",
      "Pengembangan dan peningkatan di bidang pelayanan kesehatan masyarakat.",
      "Pemeliharaan, revitalisasi serta pelestarian adat dan budaya desa.",
      "Mengupayakan berbagai hal yang dapat membangkitkan ekonomi dan daya beli masyarakat.",
      "Meningkatkan serta mewujudkan keamanan dan ketenteraman di lingkungan Desa Pandeyan.",
    ];
  return `${intro("Tentang Kami", "Kenali lebih dekat siapa kami, nilai-nilai yang kami jaga, dan semangat gotong royong yang menjadi nafas kehidupan desa ini.")}<section class="about-content wrap"><div class="vision"><span class="eyebrow">ARAH PEMBANGUNAN</span><h2>Visi <i>& Misi</i></h2><div class="visionbox"><small>VISI DESA PANDEYAN</small><h3>“Terwujudnya Masyarakat Sejahtera, Mandiri, dan Nyaman”</h3></div><div class="mission"><h3>Misi</h3><ol>${missions.map((x) => `<li>${x}</li>`).join("")}</ol></div></div><div class="about-geography"><img src="${I.map}" alt="Wilayah Desa Pandeyan"><span class="eyebrow">KECAMATAN NGEMPLAK</span><h2>Kondisi <i>Geografis</i></h2><p>Desa Pandeyan terletak pada posisi pengembangan perkotaan dan lalu lintas Jama’ah Haji ke Asrama Haji Donohudan. Jalan Tol Solo-Kertosono dan Kereta api Bandara Adi Soemarmo–Stasiun Solo Balapan melintasi Desa Pandeyan.</p></div></section><section class="strategy"><div class="wrap"><span class="eyebrow">RENCANA PEMBANGUNAN JANGKA MENENGAH DESA</span><h2>Strategi dan Arah <i>Kebijakan Desa</i></h2><div class="strategy-grid"><ol>${strategy.map((x) => `<li>${x}</li>`).join("")}</ol><div><p>Arah kebijakan belanja desa sesuai RKPDes:</p><ul><li>Efisiensi anggaran pada belanja langsung.</li><li>Memperbesar alokasi belanja langsung dan bantuan sosial.</li><li>Mencari peluang pendanaan dari berbagai sumber Pemerintah Provinsi dan Pemerintah Daerah.</li></ul></div></div><h2 class="prior-title">Prioritas <i>Desa</i></h2><div class="prior-grid">${[
    [
      "01",
      "Membuat Skala Prioritas",
      "Merangking usulan pembangunan berdasarkan manfaat yang paling mendesak dan dibutuhkan masyarakat.",
    ],
    [
      "02",
      "Menyusun Alternatif",
      "Menyusun tindakan yang layak didanai dengan memperhatikan akar masalah dan potensi Desa.",
    ],
    [
      "03",
      "Menetapkan Pilihan",
      "Memilih usulan program pembangunan prioritas dan menentukan pelaksanaan berikutnya.",
    ],
  ]
    .map(
      (x) =>
        `<div class="prior"><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></div>`,
    )
    .join(
      "",
    )}</div></div></section><section class="people wrap" id="perangkatdesa"><span class="eyebrow">MELAYANI DENGAN SEPENUH HATI</span><h2>Perangkat <i>Desa</i></h2><p class="sectiondesc">Di balik setiap langkah maju Desa Pandeyan, ada sosok-sosok berdedikasi yang bekerja dengan penuh tanggung jawab. Mereka adalah para perangkat desa yang menjadi penggerak pembangunan dan pelayan masyarakat.</p><div class="people-grid">${staff.map((s) => `<div class="person"><img src="${s[2]}" alt="${s[0]}"><div><h3>${s[0]}</h3><p>${s[1]}</p></div></div>`).join("")}</div></section>`;
}
function business(title, text, images) {
  return `<div class="business-row"><div class="business-images">${images.map((x) => `<img src="${x}" alt="${title}">`).join("")}</div><div><span class="eyebrow">POTENSI LOKAL</span><h2>${title}</h2><p>${text}</p></div></div>`;
}
function potential() {
  let gallery = [
    I.village,
    I.horse,
    I.goat,
    I.bow,
    I.tofu,
    I.field,
    I.map,
    I.s1,
    I.s2,
    I.s3,
    I.profile,
  ];
  return `${intro("Potensi Desa & UMKM", "Kami percaya, potensi desa bukan hanya untuk dilihat, tetapi juga untuk dikembangkan dan diwariskan kepada generasi mendatang.")}<section class="gallery wrap"><div class="gallery-grid">${gallery.map((x, i) => `<img class="g${i}" src="${x}" alt="Potensi Desa Pandeyan">`).join("")}</div></section><section class="business wrap">${business("Laksman Horsepark", "Awalnya, Laksman Stable hanya memiliki dua ekor kuda. Namun, karena banyaknya minat masyarakat yang ingin belajar atau berinteraksi dengan kuda, tempat ini berkembang menjadi stable profesional. Filosofinya adalah “berkuda dengan hati”: hubungan manusia dan kuda dibangun melalui kepercayaan dan koneksi emosional.", [I.horse, I.village, I.field])}${business("Peternakan Kandang Kambing", "Mas Ade merupakan pemilik usaha Peternakan Kandang Kambing, salah satu UMKM daerah di bidang peternakan dan pengolahan hasil ternak. Selain penjualan kambing, usaha ini mengembangkan produk susu kambing segar.", [I.goat, I.tofu, I.bow])}${business("Pandeyan Archery", "Osman Archery memperlihatkan bahwa keterampilan membuat perlengkapan panahan masih melekat dalam kehidupan masyarakat. Karya Bapak Ugik menjadi contoh tradisi berjalan seiring inovasi tanpa kehilangan jati diri.", [I.bow, I.goat, I.village])}${business("Pabrik Tahu Bu Tutik", "Bu Tutik telah menekuni usaha ini sejak tahun 1992. Dari kedelai pilihan hingga tahu hangat yang siap disantap, semua lahir dari tangan terampil dan semangat menjaga pangan lokal.", [I.s1, I.s2, I.s3])}</section><section class="cfd"><div class="wrap"><span class="eyebrow">RUANG PUBLIK & GAYA HIDUP</span><h2>Car Free <i>Day</i></h2><p>Ide CFD di Desa Pandeyan lahir dari keinginan menciptakan ruang publik yang aman dan nyaman sekaligus mempromosikan gaya hidup sehat. Setiap Minggu pagi, jalan utama di tengah persawahan menjadi area pejalan kaki dan pesepeda.</p><img src="${I.field}" alt="Sawah Desa Pandeyan"></div></section>`;
}
function articleList() {
  return `${intro("Artikel", "Cerita, kabar, dan inspirasi dari Desa Pandeyan.")}<section class="articles wrap">${cards()}</section><div class="pagination"><a href="#artikel">‹ Sebelumnya</a><b>1</b><a href="#artikel">Selanjutnya ›</a></div>`;
}
function article(p) {
  return `<section class="article-hero" style="background-image:linear-gradient(0deg,rgba(5,15,10,.72),rgba(5,15,10,.08)),url('${p.image}')"><div class="article-hero-inner"><span>ARTIKEL · 21 AGUSTUS 2025</span><h1>${p.title}</h1></div></section><div class="article-layout wrap"><main><div class="byline">CERITA PANDEYAN　·　21 AGUSTUS 2025</div>${p.body.map((x, i) => (x.length < 50 && i > 1 ? `<h2>${x}</h2>` : `<p>${x}</p>`)).join("")}<a class="button dark" href="${A_POST}">← Kembali ke Artikel</a></main><aside><span class="eyebrow">LATEST POST</span>${posts.map((x) => `<a class="sidepost" href="${A_POST + x.slug}/"><img src="${x.image}" alt=""><b>${x.title}</b></a>`).join("")}</aside></div>`;
}
let slides = [I.s1, I.s2, I.s3, I.field],
  n = 0;
function brandText(markup) {
  return markup
    .replace(
      />([^<>]+)</g,
      (_, text) =>
        `>${text.replaceAll("Pandeyan", "Krambilsawit").replaceAll("pandeyan", "krambilsawit").replaceAll("PANDEYAN", "KRAMBILSAWIT")}<`,
    )
    .replace(
      /(alt|title)="([^"]*)"/g,
      (_, attr, value) =>
        `${attr}="${value.replaceAll("Pandeyan", "Krambilsawit").replaceAll("pandeyan", "krambilsawit").replaceAll("PANDEYAN", "KRAMBILSAWIT")}"`,
    );
}
function render(path = decodeURI(location.pathname)) {
  let post = posts.find((p) => path.includes(p.slug));
  let page = post
    ? article(post)
    : path.includes("potensi-desa")
      ? potential()
      : path.includes("artikel")
        ? articleList()
        : path.includes("tentang-desa") || path.includes("our-team")
          ? about()
          : home();
  document.getElementById("app").innerHTML = brandText(
    header() + page + footer(),
  );
  document
    .getElementById("hamb")
    .addEventListener("click", () =>
      document.getElementById("nav").classList.toggle("show"),
    );
  document
    .getElementById("about-toggle")
    .addEventListener("click", () =>
      document.getElementById("dropdown").classList.toggle("open"),
    );
  document
    .getElementById("prev")
    ?.addEventListener("click", () => changeSlide(-1));
  document
    .getElementById("next")
    ?.addEventListener("click", () => changeSlide(1));
}
function changeSlide(d) {
  let image = document.getElementById("carousel-img");
  if (!image) return;
  n = (n + d + slides.length) % slides.length;
  image.src = slides[n];
  document.getElementById("slide-number").textContent = String(n + 1).padStart(
    2,
    "0",
  );
}
document.addEventListener("click", (e) => {
  let a = e.target.closest("a");
  if (!a || !a.getAttribute("href")?.startsWith("/")) return;
  let u = new URL(a.href);
  if (u.origin !== location.origin) return;
  e.preventDefault();
  history.pushState({}, "", u.pathname + u.hash);
  render(u.pathname);
  if (u.hash)
    setTimeout(() => document.querySelector(u.hash)?.scrollIntoView(), 0);
  else window.scrollTo(0, 0);
});
window.addEventListener("popstate", () => render());
render();
