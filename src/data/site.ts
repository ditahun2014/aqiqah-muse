// ============================================================
// SEMUA data yang perlu diganti pemilik usaha ada di file ini
// (alamat situs ada di base.mjs di folder yang sama).
// Nama usaha, nomor WhatsApp, kota layanan, alamat, dan harga
// di bawah masih CONTOH — ganti dengan data asli sebelum
// dipublikasikan dan didaftarkan ke Google.
// ============================================================

// @ts-ignore — modul JS polos supaya astro.config.mjs bisa membacanya juga
import { baseUrl } from './base.mjs';

export { baseUrl };

export const site = {
  nama: 'Aqiqah Berkah',
  kota: 'Jabodetabek',
  // Format internasional tanpa "+" dan tanpa spasi, contoh: 6281234567890
  whatsapp: '6281234567890',
  teleponTampil: '0812-3456-7890',
  alamat: 'Jl. Contoh Raya No. 1, Jakarta',
  jamLayanan: 'Setiap hari, 07.00–21.00 WIB',
  email: 'halo@aqiqahberkah.example',
  area: ['Jakarta', 'Bogor', 'Depok', 'Tangerang', 'Bekasi'],
};

export const waLink = (pesan: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(pesan)}`;

export const paket = [
  {
    nama: 'Paket Hemat',
    harga: 'Rp1.850.000',
    hargaAngka: 1850000,
    box: 50,
    ringkas: 'Untuk syukuran keluarga dekat',
    isi: [
      '1 ekor kambing betina sehat, cukup umur',
      '50 nasi box (nasi putih + lauk)',
      'Sate & gulai dari kambing aqiqah',
      'Acar, kerupuk, buah, air mineral',
      'Kartu ucapan nama anak di tiap box',
      'Gratis antar radius 10 km',
    ],
    unggulan: false,
  },
  {
    nama: 'Paket Berkah',
    harga: 'Rp2.450.000',
    hargaAngka: 2450000,
    box: 80,
    ringkas: 'Untuk keluarga dan tetangga',
    isi: [
      '1 ekor kambing jantan sehat, cukup umur',
      '80 nasi box (nasi kebuli + lauk)',
      'Sate & gulai dari kambing aqiqah',
      'Acar, kerupuk, buah, puding, air mineral',
      'Kartu ucapan + stiker nama anak',
      'Dokumentasi foto & video penyembelihan',
      'Gratis antar radius 20 km',
    ],
    unggulan: true,
  },
  {
    nama: 'Paket Premium',
    harga: 'Rp3.900.000',
    hargaAngka: 3900000,
    box: 120,
    ringkas: 'Untuk tamu undangan lebih banyak',
    isi: [
      '1 ekor domba jantan besar, cukup umur',
      '120 nasi box premium (nasi kebuli + lauk)',
      'Sate, gulai & tengkleng',
      'Acar, kerupuk udang, buah, puding, air mineral',
      'Kartu ucapan eksklusif + stiker nama anak',
      'Dokumentasi foto & video penyembelihan',
      'Gratis antar se-Jabodetabek',
    ],
    unggulan: false,
  },
];

export const menu = [
  { nama: 'Sate kambing', ket: 'Dibakar saat pesanan disiapkan, bumbu kecap rempah.' },
  { nama: 'Gulai kambing', ket: 'Kuah santan gurih, tidak terlalu pedas untuk tamu umum.' },
  { nama: 'Nasi kebuli / nasi putih', ket: 'Pilih salah satu, dimasak di hari pengantaran.' },
  { nama: 'Tengkleng (paket Premium)', ket: 'Olahan tulang dan daging dengan rempah hangat.' },
  { nama: 'Pelengkap box', ket: 'Acar segar, kerupuk, buah, puding, dan air mineral.' },
];

export const langkah = [
  {
    judul: 'Konsultasi & pilih paket',
    ket: 'Chat WhatsApp, ceritakan tanggal acara dan jumlah tamu. Kami bantu hitungkan kebutuhan box-nya, tanpa wajib pesan.',
  },
  {
    judul: 'Pilih hewan & tentukan tanggal',
    ket: 'Hewan sehat dan cukup umur sesuai syariat. Boleh datang melihat langsung atau cukup lewat foto dan video.',
  },
  {
    judul: 'Penyembelihan terdokumentasi',
    ket: 'Disembelih atas nama anak Anda, didokumentasikan foto dan video, lalu dimasak di dapur kami.',
  },
  {
    judul: 'Diantar tepat waktu',
    ket: 'Nasi box tiba hangat sebelum acara dimulai, lengkap dengan kartu ucapan nama anak.',
  },
];

export const keunggulan = [
  {
    judul: 'Sesuai syariat',
    ket: 'Hewan cukup umur, sehat, tidak cacat, dan disembelih atas nama anak.',
  },
  {
    judul: 'Harga tertulis di depan',
    ket: 'Harga per ekor, jumlah box, isi box, dan radius gratis antar tertulis apa adanya. Tidak ada biaya yang muncul belakangan.',
  },
  {
    judul: 'Dokumentasi jujur',
    ket: 'Foto dan video penyembelihan dikirim ke WhatsApp Anda di hari yang sama.',
  },
  {
    judul: 'Dapur bersih, box berlabel',
    ket: 'Dimasak di dapur produksi sendiri, dikemas rapi, dan diberi label nama anak.',
  },
  {
    judul: 'Tepat waktu',
    ket: 'Jadwal antar disepakati di awal dan dikonfirmasi ulang sehari sebelum acara.',
  },
];

export const faq = [
  {
    tanya: 'Berapa lama sebelum acara saya harus pesan?',
    jawab:
      'Idealnya 3–7 hari sebelum acara agar pilihan hewan lebih banyak. Pesan mendadak H-1 tetap kami usahakan selama stok hewan dan slot dapur tersedia.',
  },
  {
    tanya: 'Apakah saya bisa melihat hewannya dulu?',
    jawab:
      'Bisa. Anda boleh datang ke kandang kami, atau kami kirimkan foto dan video hewan yang akan disembelih atas nama anak Anda.',
  },
  {
    tanya: 'Untuk anak laki-laki dan perempuan, jumlah hewannya berapa?',
    jawab:
      'Sesuai tuntunan, anak laki-laki dua ekor kambing dan anak perempuan satu ekor. Paket di halaman ini dihitung per satu ekor; untuk dua ekor tinggal kami kalikan dan sesuaikan jumlah box-nya.',
  },
  {
    tanya: 'Apakah bisa request menu tidak pedas / tanpa santan?',
    jawab:
      'Bisa. Sampaikan saat pemesanan, misalnya gulai dibuat tidak pedas atau diganti tongseng dan sop. Menu pelengkap juga bisa disesuaikan.',
  },
  {
    tanya: 'Area pengantarannya sampai mana?',
    jawab:
      'Kami melayani Jabodetabek. Gratis ongkir sesuai radius tiap paket; di luar radius itu ada biaya antar yang kami sampaikan di awal, tanpa biaya tersembunyi.',
  },
  {
    tanya: 'Bagaimana cara pembayarannya?',
    jawab:
      'DP 50% saat pemesanan untuk mengunci hewan dan jadwal, pelunasan setelah nasi box diterima. Pembayaran bisa transfer bank atau e-wallet.',
  },
];
