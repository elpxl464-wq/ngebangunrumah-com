export const BRAND = {
  name: 'MAZID KONTRAKTOR',
  shortName: 'MAZID',
  tagline: 'Kontraktor Bangun & Renovasi',
  phoneDisplay: '085888888',
  phoneIntl: '6285888888',
  phoneFormatted: '+(62) 8588-8888',
  email: 'halo@mazidkontraktor.id',
  address: 'Jabodetabek & Bandung, Indonesia',
  hours: 'Senin – Sabtu, 08.00 – 17.00 WIB',
  copyright: '© 2026 MAZID KONTRAKTOR. All Rights Reserved.',
};

export function waLink(message = 'Halo MAZID KONTRAKTOR, saya ingin berkonsultasi seputar jasa bangun / renovasi rumah.') {
  return `https://wa.me/${BRAND.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami/' },
  { label: 'Layanan Kami', href: '/layanan-kami/' },
  { label: 'Portofolio', href: '/portofolio/' },
  { label: 'FAQ', href: '/faq/' },
];

export const SERVICES = [
  {
    id: 'bangun-rumah',
    title: 'Bangun Rumah',
    badge: '01 / Konstruksi',
    theme: 'modern-townhouse',
    description:
      'Wujudkan properti impian Anda mulai dari rumah tinggal, kostan, hingga area komersial. Tim ahli kami siap memberikan hasil konstruksi premium yang kokoh, estetis, dan selesai tepat waktu. Konsultasikan rencana proyek Anda sekarang!',
    features: [
      'Perencanaan struktur & RAB transparan',
      'Laporan progres rutin harian & mingguan',
      'Supervisi tim teknis berpengalaman',
      'Garansi pemeliharaan pasca serah terima',
    ],
  },
  {
    id: 'design-arsitek',
    title: 'Design Arsitek',
    badge: '02 / Perencanaan',
    theme: 'interior-luxury',
    description:
      'Transformasikan visi Anda menjadi arsitektur nyata yang ikonik, modern, dan inovatif serta terencana dengan matang. Kami mengedepankan efisiensi ruang tanpa mengesampingkan keindahan desain sebagai solusi arsitektural berkelanjutan untuk masa depan Anda.',
    features: [
      'Denah 2D tata ruang & gambar kerja lengkap',
      'Visualisasi 3D fasad & interior realistis',
      'Perhitungan struktur & utilitas MEP',
      'Revisi terarah hingga desain siap bangun',
    ],
  },
  {
    id: 'renovasi-rumah',
    title: 'Renovasi Rumah',
    badge: '03 / Transformasi',
    theme: 'tropical-villa',
    description:
      'Ubah hunian lama menjadi ruang hidup baru yang fungsional dan penuh estetika. Kami menghadirkan solusi cerdas dengan kualitas material unggul dan pengerjaan yang mendetail demi kenyamanan keluarga Anda.',
    features: [
      'Renovasi sebagian maupun total 1–3 lantai',
      'Peninggian lantai, atap baja ringan & fasad',
      'Penataan ulang dapur, kamar & ruang keluarga',
      'Penjadwalan kerja rapi & ramah lingkungan',
    ],
  },
];

export const CONCERNS = [
  {
    title: 'Hasil Tak Sesuai Ekspektasi',
    description: 'Takut bangunan yang selesai berbeda dari desain awal yang disepakati bersama.',
  },
  {
    title: 'Takut Biaya Tidak Transparan',
    description: 'Khawatir muncul biaya tambahan mendadak tanpa rincian RAB yang jelas sejak awal.',
  },
  {
    title: 'Bingung Memilih Material',
    description: 'Ragu menentukan kualitas bahan bangunan terbaik yang sesuai anggaran proyek Anda.',
  },
  {
    title: 'Manajemen Tukang Rumit',
    description: 'Tidak punya waktu mengawasi pekerjaan lapangan dan progres tukang setiap hari.',
  },
];

export const ADVANTAGES = [
  {
    num: '01',
    title: 'Transparansi Anggaran (RAB)',
    description: 'Setiap item pekerjaan dan spesifikasi material tercatat rinci dalam RAB resmi sebelum konstruksi dimulai.',
  },
  {
    num: '02',
    title: 'Desain Eksklusif & Custom',
    description: 'Konsep arsitektur dirancang khusus mengikuti gaya hidup, kebutuhan ruang, dan karakter lahan Anda.',
  },
  {
    num: '03',
    title: 'Supervisi Tim Ahli',
    description: 'Project Manager dan pengawas lapangan rutin melakukan pengecekan mutu di setiap tahapan kerja.',
  },
  {
    num: '04',
    title: 'Material Berkualitas Pilihan',
    description: 'Bermitra dengan pemasok tepercaya untuk memastikan spesifikasi material sesuai standar kontrak.',
  },
  {
    num: '05',
    title: 'Manajemen Proyek Terintegrasi',
    description: 'Mulai dari survei, desain, perjanjian, pelaksanaan hingga serah terima dikelola dalam satu sistem rapi.',
  },
  {
    num: '06',
    title: 'Laporan Progres Rutin',
    description: 'Pantau perkembangan pembangunan rumah Anda dengan tenang melalui dokumentasi rutin via WhatsApp.',
  },
];

export const PROCESS_STEPS = [
  {
    num: '1',
    title: 'Konsultasi',
    description: 'Anda dapat berkonsultasi bersama tim kami melalui layanan online ataupun offline.',
  },
  {
    num: '2',
    title: 'Survei Gratis',
    description: 'Anda membuat janji bersama kami untuk pelaksanaan kegiatan survei dan pengukuran lokasi.',
  },
  {
    num: '3',
    title: 'Design / RAB',
    description: 'Kami menyusun perencanaan gambar kerja dan Rencana Anggaran Biaya secara transparan.',
  },
  {
    num: '4',
    title: 'Perjanjian',
    description: 'Pada tahap ini klien dan tim kami bersepakat untuk berkerjasama melalui SPK resmi.',
  },
  {
    num: '5',
    title: 'Pelaksanaan',
    description: 'Tim memulai pelaksanaan kerja sesuai SPK dan jadwal hingga serah terima kunci dan garansi.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Sangat komunikatif dan terbantu dengan laporan progres yang rutin dikirimkan setiap minggu sehingga kami bisa memantau dari jauh.',
    name: 'Bapak Ignatius T.',
    role: 'Pemilik Proyek • Depok',
  },
  {
    quote:
      'Pengerjaan rapi, presisi, dan sesuai dengan desain serta rencana awal. Hasil renovasi rumah kami benar-benar memuaskan.',
    name: 'Bapak Billy D.',
    role: 'Renovasi Rumah • Bogor',
  },
  {
    quote:
      'Untuk spesifikasi material selalu dicek bersama tim baik kualitas maupun kuantitasnya. Proses jadi terasa aman dan jelas.',
    name: 'Bapak Ade U.',
    role: 'Bangun Kost • Bogor',
  },
  {
    quote:
      'Respon tim MAZID KONTRAKTOR cepat dan sangat membantu. Kalau ada penyesuaian kecil langsung segera ditangani dengan baik.',
    name: 'Ibu Diana R.',
    role: 'Renovasi Rumah • Jakarta',
  },
  {
    quote:
      'Dari tanah kosong menjadi rumah tinggal dua lantai yang nyaman. Timeline terjaga dan kualitas finishing sangat rapi.',
    name: 'Bapak Yudha P.',
    role: 'Bangun Rumah • Tangerang',
  },
  {
    quote:
      'Renovasi ruang belakang selesai lebih rapi dari bayangan awal kami. Komunikasi terbuka membuat seluruh proses terasa tenang.',
    name: 'Ibu Nadya S.',
    role: 'Renovasi Interior • Bekasi',
  },
];

export const TEAM_MEMBERS = [
  { name: 'Nadhrin M.', role: 'Plan Architect Manager', initials: 'NM' },
  { name: 'Izmha N.', role: 'Quantity Surveyor Manager', initials: 'IN' },
  { name: 'Ashma N.', role: 'Head of Architect', initials: 'AN' },
  { name: 'Fadhli I.', role: 'Plan Architect', initials: 'FI' },
  { name: 'Adinda P.', role: 'Project Manager', initials: 'AP' },
  { name: 'Toga M.', role: 'Senior Quantity Surveyor', initials: 'TM' },
  { name: 'Ayu L.', role: 'Accounting Coordinator', initials: 'AL' },
  { name: 'Hapizd A.', role: 'Site Surveyor', initials: 'HA' },
  { name: 'Salsabyla M.', role: 'Client Consultation Lead', initials: 'SM' },
];

export const PARTNERS = [
  'MORTAR UTAMA',
  'BAJA RINGAN SNI',
  'GRANIT TILE',
  'CAT EKSTERIOR',
  'PIPA & SANITARI',
  'KABEL & PANEL',
  'KUSEN ALUMINIUM',
  'BETON READYMIX',
];

export const FAQ_ITEMS = [
  {
    q: 'Survey',
    a: 'Tim MAZID KONTRAKTOR menyediakan layanan survei lokasi awal untuk mengukur lahan atau kondisi bangunan eksisting, berdiskusi terkait kebutuhan ruang, serta memastikan kesiapan teknis sebelum penyusunan penawaran. Hubungi 085888888 untuk menjadwalkan survei.',
  },
  {
    q: 'Gambar 3D Gratis',
    a: 'Untuk proyek bangun rumah maupun renovasi yang berlanjut ke tahap konstruksi bersama kami, klien mendapatkan visualisasi fasad 3D dan konsep tata ruang awal sebagai gambaran nyata sebelum pekerjaan lapangan dimulai.',
  },
  {
    q: 'RAB',
    a: 'Rencana Anggaran Biaya (RAB) disusun secara detail berdasarkan volume pekerjaan, jenis material, serta spesifikasi finishing yang dipilih. Tidak ada biaya tersembunyi karena seluruh pos pekerjaan dijelaskan terbuka kepada klien.',
  },
  {
    q: 'Surat Kontrak',
    a: 'Setiap kerjasama dilindungi oleh Surat Perjanjian Kerja (SPK) resmi yang mencantumkan nilai kontrak, rincian spesifikasi material, jadwal pengerjaan, skema termin pembayaran, serta ketentuan garansi.',
  },
  {
    q: 'Pembayaran',
    a: 'Pembayaran dilakukan secara bertahap (termin) mengikuti persentase progres pekerjaan aktual di lapangan. Setiap pencairan termin disertai laporan pemeriksaan progres bersama agar aman bagi kedua pihak.',
  },
  {
    q: 'Tahapan Pengerjaan',
    a: 'Alur pengerjaan meliputi: Konsultasi awal → Survei lokasi → Perencanaan desain & RAB → Penandatanganan SPK → Pelaksanaan konstruksi terawasi → Serah terima kunci dan masa garansi.',
  },
  {
    q: 'Addendum',
    a: 'Jika di tengah pengerjaan terdapat perubahan atau penambahan ruang lingkup pekerjaan atas permintaan klien, perubahan tersebut dicatat rapi dalam dokumen Addendum lengkap dengan penyesuaian biaya dan waktu yang disetujui bersama.',
  },
  {
    q: 'Berita Acara Serah Terima',
    a: 'Setelah pekerjaan selesai 100%, tim bersama klien melakukan checklist kualitas menyeluruh. Apabila seluruh item telah sesuai standar, kedua pihak menandatangani Berita Acara Serah Terima (BAST).',
  },
  {
    q: 'Masa Garansi',
    a: 'MAZID KONTRAKTOR memberikan masa garansi pemeliharaan pasca serah terima untuk memastikan struktur, atap, serta detail finishing berfungsi baik. Apabila ditemukan kendala selama masa garansi, tim kami siap menindaklanjuti.',
  },
];

export const LOCATIONS = [
  'Jakarta',
  'Jakarta Selatan',
  'Bogor',
  'Depok',
  'Tangerang',
  'Tangerang Selatan',
  'Bekasi',
  'Karawang',
  'Bandung',
  'Cimahi',
  'Lainnya',
];
