export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  details: string[];
  image: string;
  highlight?: boolean;
}

export interface PillarItem {
  id: "convert" | "restoration" | "repaint";
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  chassisFocus: string;
  image: string;
  imageCaption: string;
}

export interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category:
    | "Karya & Hasil Jadi"
    | "Proses Garasi"
    | "Koleksi Part & Velg"
    | "Fasilitas & Tim";
  caption: string;
  objectPosition?: string;
}

export interface AdvantageItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image?: string;
}

export interface ChassisGuideItem {
  id: string;
  code: string;
  era: string;
  engines: string;
  nickname: string;
  summary: string;
  focusChecks: string[];
  popularWork: string;
  image: string;
}

export interface PaintColorOption {
  id: string;
  name: string;
  oemCode: string;
  hex: string;
  metallicHex: string;
  vibe: string;
  description: string;
  pairing: string;
  image?: string;
  imageCaption?: string;
}

export interface FaqItem {
  id: string;
  ticket: string;
  question: string;
  answer: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ehrtgarage.id"
).replace(/\/+$/, "");

export const GARAGE_INFO = {
  name: "EHRT Garage",
  fullName: "Ega Hermawan Racing Team",
  siteUrl: SITE_URL,
  established: "2008",
  pic: "Admin",
  tagline:
    "Spesialis BMW Klasik, Convert, Restoration & Repaint — Dari Penghobi, Untuk Penghobi.",
  heroSubtitle:
    "Dari perawatan rutin, perbaikan kaki-kaki, konversi bodi ikonik hingga restorasi & repaint total khusus BMW. Dikerjakan dengan teliti di bengkel bernuansa garasi komunitas di Cibadak, Sukabumi.",
  story: [
    "Berdiri sejak 2008 di Cibadak, Sukabumi, EHRT Garage (Ega Hermawan Racing Team) lahir dari kecintaan mendalam terhadap dunia balap dan BMW klasik—khususnya seri E30 hingga berbagai generasi BMW lainnya.",
    "Kami percaya merawat BMW bukan sekadar mengganti komponen, melainkan menjaga karakter, presisi, dan kepuasan pemiliknya. Di sini, Anda bisa berdiskusi langsung di depan ruang mesin bersama tim kami, dalam suasana garasi berfasad bambu yang santai dan terbuka layaknya rumah para Bimmer.",
  ],
  address: "Jl. Raya Karang Tengah, Cibadak, Kab. Sukabumi, Jawa Barat",
  mapsUrl: "https://maps.app.goo.gl/QhTVB92qnCUEqbmX7",
  mapsEmbedQuery: "EHRT+Garage+Cibadak+Sukabumi",
  hours: {
    weekdays: "Senin – Sabtu · 08.30 – 17.00 WIB",
    sunday: "Minggu · Tutup (By Appointment)",
  },
  // Catatan: sesuai brief PIC tertulis 0821-1084-073; silakan sesuaikan di sini jika ada pembaruan digit
  whatsappDisplay: "0821-1084-073",
  whatsappNumber: "628211084073",
  instagram: "https://www.instagram.com/ehrt.garage",
  instagramHandle: "@ehrt.garage",
  facebook: "https://www.facebook.com/ehrt.garage",
  facebookHandle: "EHRT Garage",
  tiktok: "https://www.tiktok.com/@ehrt.garage",
  tiktokHandle: "@ehrt.garage",
  shopee: "https://shopee.co.id/ehrt.garage",
  shopeeHandle: "ehrt.garage",
  tokopedia: "https://www.tokopedia.com/ehrt-garage",
  tokopediaHandle: "ehrt-garage",
  chassisSupported: [
    "BMW E30",
    "BMW E36",
    "BMW E46",
    "BMW E34 · E39",
    "BMW Klasik & Modern",
  ],
};

export const PILLARS: PillarItem[] = [
  {
    id: "convert",
    index: "01",
    title: "Convert & Custom Build",
    subtitle: "Ubah karakter bodi & tampilan sesuai impian Bimmer sejati",
    description:
      "Berpengalaman menggarap konversi bodi ikonik—mulai dari konversi 4-door ke 2-door Coupe, Touring (Station Wagon), Panel Van custom, pemasangan bodykit M-Tech, hingga setup fitment velg BBS yang proporsional.",
    highlights: [
      "Konversi bodi 2-Door Coupe, Touring, Panel Van & bodykit M-Tech",
      "Ketersediaan part, doortrim & panel konversi klasik BMW",
      "Setup fitment velg, suspensi & stance rapi",
    ],
    chassisFocus: "BMW E30 · E36 · E46 · Custom Convert",
    image: "/images/workshop/e30-coupe-merah-jadi.jpg",
    imageCaption:
      "BMW E30 Coupe 2-Door hasil convert & finishing rapi di bengkel EHRT Garage.",
  },
  {
    id: "restoration",
    index: "02",
    title: "Total Restoration",
    subtitle: "Mengembalikan jiwa, struktur bodi, dan kerapian BMW klasik",
    description:
      "Mulai dari pengerjaan bodi keropos dan fabrikasi panel berbahan plat + epoksi, peremajaan mesin 4 & 6 silinder (M10, M20, M40, M50), perapihan interior, hingga kaki-kaki yang senyap dikendarai.",
    highlights: [
      "Fabrikasi bodi, las sasis & pelapisan epoksi menyeluruh",
      "Overhaul & peremajaan mesin 4 & 6 silinder BMW",
      "Rekondisi interior, kelistrikan & kaki-kaki",
    ],
    chassisFocus: "M10 · M20 · M40 · M50 · Classic Chassis",
    image: "/images/workshop/e30-convert-kupe-las.jpg",
    imageCaption:
      "Tahap restorasi & fabrikasi pelat bodi menyeluruh sebelum naik epoksi dan masuk bilik cat.",
  },
  {
    id: "repaint",
    index: "03",
    title: "Body Repair & Repaint",
    subtitle: "Cat ulang mulus di bilik cat, warna solid & finishing mengkilap",
    description:
      "Pengecatan ulang menyeluruh (siraman maupun kerok total) di bilik cat EHRT Garage dengan persiapan permukaan yang sabar, nat bodi presisi, dan peracikan warna OEM klasik maupun custom pilihan Anda.",
    highlights: [
      "Pengerjaan kerok total, epoksi & repaint full body",
      "Las ketok bodi & pelurusan nat pintu/kap presisi",
      "Finishing clear coat basah mengkilap & poles detail",
    ],
    chassisFocus: "OEM Classic Colors · Custom Shades",
    image: "/images/workshop/e30-mtech-putih.jpg",
    imageCaption:
      "Kilap cat Alpinweiß basah berpadu livery M-Sport & nat bodi presisi hasil garapan EHRT Garage.",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "mint-repaint",
    tabLabel: "Case 01 · Repaint E30 Mint",
    title: "PROSES BILIK CAT HINGGA HASIL AKHIR REPAINT",
    subtitle:
      "Dokumentasi asli BMW E30 2-door saat tahap pengecatan di bilik cat EHRT Garage hingga tampil mengkilap dengan M-Tech II & velg BBS.",
    beforeSrc: "/images/workshop/e30-cat-mint-proses.jpg",
    afterSrc: "/images/workshop/e30-mint-jadi.jpg",
    beforeLabel: "Proses di Bilik Cat EHRT",
    afterLabel: "Hasil Repaint & Finishing",
    beforeAlt: "Proses pengecatan BMW E30 Mint-Blue di bilik cat EHRT Garage",
    afterAlt: "Hasil akhir BMW E30 Mint-Blue selesai repaint di EHRT Garage",
  },
  {
    id: "body-to-mtech",
    tabLabel: "Case 02 · Fabrikasi & Convert",
    title: "DARI PEMBENTUKAN BODI HINGGA STANDAR SHOW-READY",
    subtitle:
      "Transformasi pengerjaan bodi & epoksi di bengkel menjadi tampilan BMW E30 M-Tech putih lengkap dengan livery & fitment rapi.",
    beforeSrc: "/images/workshop/e30-epoksi-bodi.jpg",
    afterSrc: "/images/workshop/e30-mtech-putih.jpg",
    beforeLabel: "Tahap Fabrikasi & Epoksi",
    afterLabel: "Hasil Convert M-Tech Putih",
    beforeAlt: "Tahap fabrikasi bodi dan epoksi BMW E30 di EHRT Garage",
    afterAlt: "Hasil convert BMW E30 M-Tech putih di EHRT Garage",
  },
  {
    id: "mtech-fitting-red",
    tabLabel: "Case 03 · Fitting → Repaint Merah",
    title: "FITTING PANEL M-TECH II HINGGA CAT MERAH MENGKILAP",
    subtitle:
      "Ketelitian penyetelan apron & dudukan bemper M-Tech II sebelum naik warna merah basah hingga ke ruang mesin.",
    beforeSrc: "/images/workshop/e30-fitting-bemper.jpg",
    afterSrc: "/images/workshop/e30-merah-repaint.jpg",
    beforeLabel: "Tahap Fitting Bemper & Apron",
    afterLabel: "Fresh Repaint Merah & Rakit",
    beforeAlt: "Tahap fitting apron dan bemper depan BMW E30 M-Tech II",
    afterAlt: "Hasil repaint merah mengkilap BMW E30 di EHRT Garage",
  },
  {
    id: "coupe-convert-build",
    tabLabel: "Case 04 · Convert 4-Door → Coupe",
    title: "FABRIKASI PELAT & CONVERT BODI 2-DOOR COUPE",
    subtitle:
      "Transformasi nyata konversi BMW E30 4-door menjadi 2-door Coupe: mulai dari pengelasan quarter panel plat baru & pintu panjang hingga tampil mengkilap.",
    beforeSrc: "/images/workshop/e30-convert-kupe-las.jpg",
    afterSrc: "/images/workshop/e30-coupe-merah-jadi.jpg",
    beforeLabel: "Fabrikasi Plat & Pintu Coupe",
    afterLabel: "E30 Coupe Merah Selesai",
    beforeAlt:
      "Proses pengelasan quarter panel dan konversi pintu BMW E30 2-door coupe di EHRT Garage",
    afterAlt:
      "BMW E30 Coupe 2-door merah hasil convert dan repaint EHRT Garage",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "tune-up",
    code: "SRV-01",
    title: "Tune Up & Ganti Oli",
    shortDesc:
      "Perawatan berkala mesin BMW, pembersihan ruang bakar, cek pengapian, serta penggantian oli & filter sesuai spesifikasi mesin BMW Anda.",
    details: ["Ganti Oli & Filter", "Cek Busi & Injektor", "Setting Mesin BMW"],
    image: "/images/workshop/diagnostik-mesin.jpg",
    highlight: true,
  },
  {
    id: "ecu-diagnostik",
    code: "SRV-02",
    title: "Servis Rutin & Diagnostik ECU",
    shortDesc:
      "Pengecekan sistem injeksi, pembacaan fault code scanner, sensor-sensor mesin, hingga kalibrasi agar tarikan responsif dan efisien.",
    details: ["Scan Fault Code", "Cek Sensor & Airflow", "Troubleshooting Injeksi"],
    image: "/images/workshop/konsultasi.jpg",
  },
  {
    id: "kaki-kaki",
    code: "SRV-03",
    title: "Kaki-Kaki, Axle & Fitment",
    shortDesc:
      "Penanganan suspensi bunyi, bushing arm, shockbreaker, rack steer, gardan/axle, hingga setelan stance & velg BBS klasik yang stabil.",
    details: ["Bushing & Ball Joint", "Shockbreaker & Stance", "Rack Steer & Rem"],
    image: "/images/workshop/kaki-kaki.jpg",
  },
  {
    id: "overhaul-mesin",
    code: "SRV-04",
    title: "Overhaul & Perbaikan Mesin",
    shortDesc:
      "Turun mesin total maupun setengah, atasi rembes oli, masalah overheat, hingga peremajaan komponen internal mesin klasik BMW.",
    details: ["Overhaul & Remajakan Mesin", "Atasi Overheat", "Ganti Packing & Seal"],
    image: "/images/workshop/mesin-bmw.jpg",
    highlight: true,
  },
  {
    id: "servis-ac",
    code: "SRV-05",
    title: "Servis AC & Perapihan Interior",
    shortDesc:
      "Pengecekan kebocoran freon, servis kompresor/kondensor agar kabin dingin, serta perapihan panel pintu, jok & setir M-Tech.",
    details: ["Servis AC Kabin", "Perapihan Jok & Doortrim", "Detail Interior"],
    image: "/images/workshop/interior-e30-mtech.jpg",
  },
  {
    id: "body-repair",
    code: "SRV-06",
    title: "Body Repair, Las & Cat",
    shortDesc:
      "Perbaikan bodi penyok, pengelasan karat/keropos khas mobil lawas, restorasi eksterior, hingga pengecatan ulang (repaint) di bilik cat.",
    details: ["Las Keropos & Sasis", "Repaint Bilik Cat", "Convert Panel & Bodykit"],
    image: "/images/workshop/e30-cat-mint-proses.jpg",
    highlight: true,
  },
  {
    id: "kelistrikan-modif",
    code: "SRV-07",
    title: "Kelistrikan, Part & Modifikasi",
    shortDesc:
      "Perapihan kabel bodi (rewiring), perbaikan modul kelistrikan, pemasangan part OEM/M-Tech, hingga modifikasi sesuai konsep Bimmer Anda.",
    details: ["Rewiring Kabel Rapi", "Part OEM & Bodykit", "Modifikasi Konsep"],
    image: "/images/workshop/koleksi-part-coupe.jpg",
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "spesialis",
    number: "01",
    title: "Fokus Spesialis BMW Luar-Dalam",
    description:
      "Berpengalaman sejak 2008 mendalami karakter khas BMW—mulai dari E30, E36, E46 hingga generasi BMW lainnya, baik mesin, kelistrikan, maupun bodi.",
    image: "/images/workshop/mesin-bmw.jpg",
  },
  {
    id: "one-stop",
    number: "02",
    title: "One-Stop: Rawat, Convert, Restorasi & Repaint",
    description:
      "Tidak perlu pindah-pindah bengkel. Urusan mesin, kaki-kaki, las bodi, konversi tampilan, sampai cat ulang rapi selesai di satu atap.",
    image: "/images/workshop/e30-merah-repaint.jpg",
  },
  {
    id: "transparan",
    number: "03",
    title: "Konsultasi Jujur Langsung di Depan Mesin",
    description:
      "Pemilik bisa diskusi terbuka bersama tim kami soal kondisi komponen, prioritas perbaikan, dan estimasi sebelum pekerjaan jalan.",
    image: "/images/workshop/konsultasi.jpg",
  },
  {
    id: "nyaman",
    number: "04",
    title: "Garasi Sejuk & Area Parkir Lega",
    description:
      "Berlokasi di udara sejuk Cibadak dengan akses gerbang lebar dan halaman parkir lega—aman untuk keluar-masuk BMW ceper maupun towing.",
    image: "/images/workshop/area-parkir.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "e30-coupe-merah-jadi",
    src: "/images/workshop/e30-coupe-merah-jadi.jpg",
    title: "BMW E30 Coupe 2-Door Convert Merah",
    category: "Karya & Hasil Jadi",
    caption:
      "Hasil convert bodi 2-door coupe lengkap dengan fresh repaint merah mengkilap, bumper M-Tech II, dan velg BBS di EHRT Garage.",
    objectPosition: "50% 56%",
  },
  {
    id: "e30-panel-van",
    src: "/images/workshop/e30-panel-van.jpg",
    title: "BMW E30 Convert Panel Van Custom",
    category: "Karya & Hasil Jadi",
    caption:
      "Garapan custom langka BMW E30 2-Door Panel Van (Shooting Brake) putih dipadukan velg BBS gold klasik.",
    objectPosition: "50% 66%",
  },
  {
    id: "e30-touring-putih",
    src: "/images/workshop/e30-touring-putih.jpg",
    title: "BMW E30 Touring Convert & BBS RS",
    category: "Karya & Hasil Jadi",
    caption:
      "Konversi bodi BMW E30 Touring (Station Wagon) putih dalam tahap finishing kaca belakang & setup stance BBS RS.",
    objectPosition: "50% 72%",
  },
  {
    id: "e30-coupe-putih-bengkel",
    src: "/images/workshop/e30-coupe-putih-bengkel.jpg",
    title: "BMW E30 Coupe Putih & Ikon E30 Atap",
    category: "Karya & Hasil Jadi",
    caption:
      "Unit BMW E30 Coupe putih bersih bervelg palang 5 silver di halaman garasi di bawah ikon E30 M3 merah EHRT.",
    objectPosition: "50% 54%",
  },
  {
    id: "e30-krem-hartge",
    src: "/images/workshop/e30-krem-hartge.jpg",
    title: "BMW E30 Pre-Facelift Klasik · Hella",
    category: "Karya & Hasil Jadi",
    caption:
      "BMW E30 Pre-Facelift warna krem/beige lengkap bumper chrome, cover foglamp Hella, badge Hartge & velg Bottlecap OEM.",
    objectPosition: "50% 62%",
  },
  {
    id: "e30-mint-jadi",
    src: "/images/workshop/e30-mint-jadi.jpg",
    title: "BMW E30 2-Door Mint-Blue",
    category: "Karya & Hasil Jadi",
    caption:
      "Selesai repaint total & rakit M-Tech II di bawah spanduk EHRT Motor Sport.",
  },
  {
    id: "e30-mtech-putih",
    src: "/images/workshop/e30-mtech-putih.jpg",
    title: "BMW E30 Putih Custom & BBS RS",
    category: "Karya & Hasil Jadi",
    caption:
      "Unit convert BMW E30 putih dengan stripe M-Sport dan velg deep-dish di dalam garasi.",
  },
  {
    id: "e30-merah-repaint",
    src: "/images/workshop/e30-merah-repaint.jpg",
    title: "BMW E30 Merah Fresh Repaint",
    category: "Karya & Hasil Jadi",
    caption:
      "Pengecatan ulang merah solid mengkilap hingga ruang mesin & proses perakitan akhir.",
  },
  {
    id: "interior-e30",
    src: "/images/workshop/interior-e30-mtech.jpg",
    title: "Interior BMW E30 Coupe",
    category: "Karya & Hasil Jadi",
    caption:
      "Kabin BMW E30 Coupe rapi lengkap dengan setir M-Tech jahitan tricolor, jok sport, dan doortrim segar.",
  },
  {
    id: "e30-convert-kupe-las",
    src: "/images/workshop/e30-convert-kupe-las.jpg",
    title: "Fabrikasi Plat & Convert E30 Coupe",
    category: "Proses Garasi",
    caption:
      "Pengelasan quarter panel plat baru dan penyetelan pintu panjang untuk konversi E30 4-door menjadi 2-door coupe.",
    objectPosition: "50% 55%",
  },
  {
    id: "e30-coupe-merah-proses",
    src: "/images/workshop/e30-coupe-merah-proses.jpg",
    title: "Perakitan Pasca Cat E30 Coupe Merah",
    category: "Proses Garasi",
    caption:
      "Tahap perakitan kaca, trim hitam, dan perapihan kabin E30 Coupe 2-door setelah keluar dari ruang cat.",
    objectPosition: "50% 62%",
  },
  {
    id: "e30-cat-proses",
    src: "/images/workshop/e30-cat-mint-proses.jpg",
    title: "Bilik Cat EHRT Garage",
    category: "Proses Garasi",
    caption:
      "Proses pengecatan bodi penuh BMW E30 Mint-Blue langsung di ruang cat bengkel.",
  },
  {
    id: "e30-fitting-bemper",
    src: "/images/workshop/e30-fitting-bemper.jpg",
    title: "Fitting Bodykit & Apron M-Tech II",
    category: "Proses Garasi",
    caption:
      "Penyetelan presisi dudukan bemper dan front valance M-Tech II sebelum masuk tahap pengecatan.",
  },
  {
    id: "e36-cabrio-cat",
    src: "/images/workshop/e36-cabrio-cat.jpg",
    title: "BMW E36 Cabriolet Body & Paint",
    category: "Proses Garasi",
    caption:
      "Persiapan pengecatan dan masking rapi pada unit BMW E36 Convertible.",
  },
  {
    id: "e30-epoksi",
    src: "/images/workshop/e30-epoksi-bodi.jpg",
    title: "Fabrikasi Bodi & Epoksi E30",
    category: "Proses Garasi",
    caption:
      "Pembentukan panel bodi belakang, flare fender & pelapisan epoksi sebelum pengecatan.",
  },
  {
    id: "mesin-bmw",
    src: "/images/workshop/mesin-bmw.jpg",
    title: "Perakitan Mesin BMW 6-Silinder",
    category: "Proses Garasi",
    caption:
      "Mesin legendaris 6-silinder BMW dirapikan lengkap dengan transmisi sebelum naik sasis.",
  },
  {
    id: "koleksi-part-coupe",
    src: "/images/workshop/koleksi-part-coupe.jpg",
    title: "Paket Part Convert E30 Coupe",
    category: "Koleksi Part & Velg",
    caption:
      "Stok pintu & panel coupe E30, bemper M-Tech, lampu belakang & velg BBS Style 5.",
  },
  {
    id: "part-doortrim-coupe",
    src: "/images/workshop/part-doortrim-coupe.jpg",
    title: "Doortrim & Lis Bodi E30 2-Door Coupe",
    category: "Koleksi Part & Velg",
    caption:
      "Kelengkapan panel doortrim pintu panjang, trim quarter belakang, dan lis bodi untuk proyek convert E30 Coupe.",
    objectPosition: "50% 55%",
  },
  {
    id: "koleksi-velg-bbs",
    src: "/images/workshop/koleksi-velg-bbs.jpg",
    title: "Koleksi Velg Klasik BMW & BBS",
    category: "Koleksi Part & Velg",
    caption:
      "Deretan velg basketweave OEM BMW & BBS klasik yang tersedia untuk melengkapi tampilan BMW Anda.",
  },
  {
    id: "ornamen-e30-lips",
    src: "/images/workshop/ornamen-e30-lips.jpg",
    title: "Front-Cut E30 & Koleksi Front Lip",
    category: "Koleksi Part & Velg",
    caption:
      "Ikon front-cut BMW E30 di dinding bambu lengkap dengan pilihan front lip spoiler.",
  },
  {
    id: "tim",
    src: "/images/workshop/tim-ehrt.jpg",
    title: "Tim EHRT Garage",
    category: "Fasilitas & Tim",
    caption:
      "Tim mekanik & bodyworks EHRT Garage bersama unit E30 putih dan ikon E30 merah di atap.",
  },
  {
    id: "konsultasi",
    src: "/images/workshop/konsultasi.jpg",
    title: "Diskusi Langsung di Ruang Mesin",
    category: "Fasilitas & Tim",
    caption:
      "Transparansi pengecekan dan konsultasi teknis langsung bersama pemilik mobil.",
  },
  {
    id: "kaki-kaki",
    src: "/images/workshop/kaki-kaki.jpg",
    title: "Penanganan Kaki-Kaki & Rem",
    category: "Proses Garasi",
    caption:
      "Pengecekan suspensi, cakram rem, dan komponen kaki-kaki agar bantingan tetap stabil.",
  },
  {
    id: "ruang-tunggu",
    src: "/images/workshop/ruang-tunggu.jpg",
    title: "Ruang Tunggu Ber-AC & Meja Blok Mesin",
    category: "Fasilitas & Tim",
    caption:
      "Ruang tunggu ber-AC dengan sofa nyaman dan meja kaca unik berkaki blok mesin asli.",
  },
  {
    id: "area-parkir",
    src: "/images/workshop/area-parkir.jpg",
    title: "Gerbang Bambu & Parkir Luas",
    category: "Fasilitas & Tim",
    caption:
      "Akses masuk lega berpagar bambu di Jl. Raya Karang Tengah, Cibadak, Sukabumi.",
  },
];

export const CHASSIS_GUIDES: ChassisGuideItem[] = [
  {
    id: "e30",
    code: "E30",
    era: "1982 – 1994",
    engines: "M10 · M20 · M40",
    nickname: "Ikon Klasik Legendaris",
    summary:
      "Seri favorit di EHRT Garage. Butuh perhatian ekstra pada titik karat bodi, penyetelan injeksi/airflow agar langsam stabil, serta keselarasan kaki-kaki, interior, dan trim eksterior.",
    focusChecks: [
      "Inspeksi lantai, bagasi & apron dari karat/keropos serta las sasis rapi",
      "Tuning mesin M10/M20/M40, cek AFM, selang vakum & sistem pendingin",
      "Peremajaan bushing arm, shockbreaker, rack steer & setup velg BBS",
      "Convert bodi (2-Door Coupe / Touring / Panel Van / M-Tech) & repaint total di bilik cat",
    ],
    popularWork: "Convert Bodi · Total Restoration · Repaint",
    image: "/images/workshop/e30-coupe-putih-bengkel.jpg",
  },
  {
    id: "e36",
    code: "E36",
    era: "1990 – 2000",
    engines: "M40 · M43 · M50 · M52",
    nickname: "Karakter Berkendara Era 90-an",
    summary:
      "Sasis tajam untuk harian maupun weekend drive (sedan, coupe, hingga cabrio). Titik krusialnya ada pada sistem pendingin, kaki-kaki, dan kerapian bodi serta cat.",
    focusChecks: [
      "Pengecekan jalur pendingin, waterpump & pencegahan overheat",
      "Diagnostik ECU, sensor camshaft/crankshaft & tarikan mesin 4/6 silinder",
      "Rekondisi kaki-kaki, ball joint, trailing arm bushing & pengereman",
      "Body repair, pelurusan nat pintu & penyegaran cat (repaint)",
    ],
    popularWork: "Servis Rutin · Overhaul · Body & Paint",
    image: "/images/workshop/e36-cabrio-cat.jpg",
  },
  {
    id: "e46",
    code: "E46",
    era: "1998 – 2006",
    engines: "M43 · N42 · N46 · M54",
    nickname: "Klasik Modern yang Nyaman",
    summary:
      "Nyaman dan bertenaga bila kelistrikan, sistem vakum/CCV, serta suspensinya sehat. Cocok untuk pemilik harian yang ingin BMW bebas rembes dan bebas lampu check engine.",
    focusChecks: [
      "Scan fault code ECU, pengecekan misfire, koil & sensor mesin",
      "Penanganan rembes oli gasket valve cover, oil filter housing & CCV",
      "Servis AC kabin, kelistrikan modul & peremajaan kaki-kaki empuk",
      "Poles/repaint panel bodi dan upgrade tampilan OEM+ rapi",
    ],
    popularWork: "Diagnostik ECU · Kaki-Kaki · Servis AC",
    image: "/images/workshop/diagnostik-mesin.jpg",
  },
  {
    id: "other",
    code: "SERI BMW LAIN",
    era: "Classic & Modern",
    engines: "E28 · E34 · E39 · E90 · F30",
    nickname: "Perawatan Lintas Generasi BMW",
    summary:
      "Selain E30, E36, dan E46, EHRT Garage juga menangani seri BMW klasik maupun modern lainnya—mulai dari Seri 5 (E28/E34/E39) hingga E90 dan F30 dengan standar ketelitian spesialis BMW.",
    focusChecks: [
      "Tune up rutin, ganti oli mesin/transmisi & pengecekan menyeluruh khas BMW",
      "Diagnostik ECU, kelistrikan modul & sistem AC kabin",
      "Perbaikan kaki-kaki, suspensi, bushing & axle agar stabil",
      "Body repair, las bodi & pengecatan ulang (repaint) presisi",
    ],
    popularWork: "Servis Rutin · Kaki-Kaki · Body & Paint",
    image: "/images/workshop/suasana-bengkel.jpg",
  },
];

export const PAINT_COLORS: PaintColorOption[] = [
  {
    id: "alpinweiss",
    name: "Alpinweiß II",
    oemCode: "BMW 218",
    hex: "#ECEBE4",
    metallicHex: "#FFFFFF",
    vibe: "Klasik Motorsport Bersih",
    description:
      "Putih klasik paling ikonik untuk BMW E30/E36. Menonjolkan garis tajam bodi M-Tech dan sangat kontras dipadukan dengan livery M-Stripe maupun trim hitam pekat.",
    pairing: "Velg BBS RS silver/polished + list bodi hitam doff",
    image: "/images/workshop/e30-coupe-putih-bengkel.jpg",
    imageCaption:
      "BMW E30 Coupe Alpinweiß bersih di halaman garasi di bawah ikon E30 M3 merah EHRT.",
  },
  {
    id: "brilliantrot",
    name: "Brilliantrot",
    oemCode: "BMW 308",
    hex: "#C81E1E",
    metallicHex: "#FF4D4D",
    vibe: "Merah Sporty Berkarakter",
    description:
      "Merah solid legendaris khas E30 M3 & M-Tech. Memberi aura garang, mencolok di jalan raya, dan terlihat sangat hidup dengan finishing clear coat basah.",
    pairing: "Velg silver / gunmetal + headlamp smoked atau kuning",
    image: "/images/workshop/e30-coupe-merah-jadi.jpg",
    imageCaption:
      "BMW E30 Coupe 2-Door hasil convert & fresh repaint merah di EHRT Garage.",
  },
  {
    id: "mint-custom",
    name: "EHRT Mint-Blue",
    oemCode: "Custom Shade",
    hex: "#9EE7EB",
    metallicHex: "#D4FAFC",
    vibe: "Segar & Jadi Pusat Perhatian",
    description:
      "Pilihan warna custom cerah yang langsung mencuri perhatian di acara kumpul komunitas maupun kontes, tetap terasa proporsional pada siluet klasik E30.",
    pairing: "Velg BBS lips polish + bodykit M-Tech II sewarna bodi",
    image: "/images/workshop/e30-mint-jadi.jpg",
    imageCaption: "BMW E30 2-door Mint-Blue selesai repaint total di EHRT Garage.",
  },
  {
    id: "dark-green",
    name: "Lagunengrün",
    oemCode: "BMW 266",
    hex: "#28362C",
    metallicHex: "#495E4F",
    vibe: "Elegan & Berwibawa",
    description:
      "Hijau tua berkarakter elegan dan dewasa. Di bawah cahaya matahari tampil berkelas, sementara di malam hari terlihat gelap misterius.",
    pairing: "Velg BBS gold center + interior kulit gelap atau tan",
  },
  {
    id: "diamantschwarz",
    name: "Diamantschwarz",
    oemCode: "BMW 181",
    hex: "#1B1B1D",
    metallicHex: "#4A4A52",
    vibe: "Hitam Metalik Klasik",
    description:
      "Hitam metalik klasik yang selalu jadi favorit pemilik BMW lintas generasi. Menuntut ketelitian tinggi pada pelurusan nat bodi dan poles akhir bebas gelombang.",
    pairing: "Kidney grille chrome atau shadowline + velg silver klasik",
  },
  {
    id: "estoril",
    name: "Estoril Blau",
    oemCode: "BMW 335",
    hex: "#1E5B94",
    metallicHex: "#4EA1E8",
    vibe: "Biru Khas Seri M",
    description:
      "Biru metalik khas lini BMW M era 90-an. Cocok untuk E36/E46 yang ingin tampil sporty sekaligus mempertahankan identitas OEM BMW.",
    pairing: "Velg M-Contour / Style 5 + trim hitam satin",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "luar-kota",
    ticket: "WO-01",
    question:
      "Apakah menerima unit BMW dari luar Sukabumi (Jakarta, Bogor, Bandung)?",
    answer:
      "Ya, kami sering menerima unit BMW dari luar kota—terutama untuk pengerjaan convert, restorasi bodi/mesin, dan repaint total yang butuh ketelitian waktu. Anda bisa konsultasi dulu via WhatsApp sebelum unit dibawa atau dikirim via towing.",
  },
  {
    id: "update-progres",
    ticket: "WO-02",
    question:
      "Bagaimana cara memantau progres jika BMW dititipkan untuk restorasi atau repaint?",
    answer:
      "Setiap tahapan penting—mulai dari bongkar, pengelasan karat/epoksi, fitting panel, penyetelan mesin, hingga masuk bilik cat—akan kami dokumentasikan dan kirimkan berkala melalui WhatsApp agar pemilik tetap tenang.",
  },
  {
    id: "konsultasi-konsep",
    ticket: "WO-03",
    question:
      "Belum punya gambaran pasti soal konsep convert atau warna cat, apakah bisa diskusi dulu?",
    answer:
      "Tentu. Anda bisa ngobrol langsung dengan Admin & tim EHRT Garage untuk membahas opsi bodykit (OEM+ / M-Tech / custom), ketersediaan part konversi, hingga pilihan warna cat yang paling pas dengan karakter BMW Anda.",
  },
  {
    id: "estimasi-waktu",
    ticket: "WO-04",
    question:
      "Kenapa daftar harga pasti tidak dicantumkan di website?",
    answer:
      "Kondisi setiap BMW klasik berbeda-beda—terutama pada bagian bodi (ada tidaknya karat tersembunyi), kelengkapan trim, dan kondisi mesin/kaki-kaki. Kami lebih memilih cek kondisi nyata bersama pemilik agar estimasi pengerjaan dan biayanya jujur serta akurat.",
  },
  {
    id: "jadwal-datang",
    ticket: "WO-05",
    question:
      "Apakah harus buat janji (appointment) sebelum datang ke EHRT Garage?",
    answer:
      "Bengkel buka Senin–Sabtu pukul 08.30–17.00 WIB (Minggu tutup / khusus by appointment). Sangat disarankan chat WhatsApp lebih dulu sebelum datang agar tim kami bisa menyiapkan slot konsultasi dan pengecekan unit Anda.",
  },
];

export interface GarageWibStatus {
  isOpen: boolean;
  label: string;
}

/** Computes current open/closed garage status in Asia/Jakarta (WIB). */
export function getGarageWibStatus(now: Date = new Date()): GarageWibStatus {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = hour * 60 + minute;
  const isWorkday = weekday !== "Sun";
  const isOpen = isWorkday && mins >= 8 * 60 + 30 && mins < 17 * 60;

  return {
    isOpen,
    label: isOpen
      ? "BUKA · s/d 17.00 WIB"
      : weekday === "Sun"
      ? "MINGGU · BY APPOINTMENT"
      : "TUTUP · BUKA 08.30 WIB",
  };
}

export function buildWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    "Halo EHRT Garage, saya ingin konsultasi terkait servis / convert / restorasi BMW saya.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${GARAGE_INFO.whatsappNumber}?text=${text}`;
}
