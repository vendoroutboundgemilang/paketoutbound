var WA = "https://wa.me/6282211221909?text=";
function waLink(msg){ return WA + encodeURIComponent(msg); }
function waPaket(nama, locs){
var loc = (locs && locs.length) ? " Lokasi pilihan: " + locs.join(" / ") + " (sebutkan pilihanmu)." : "";
return waLink("Halo Alinda, saya ingin bertanya tentang " + nama + " (Paket Outbound Malang — Gemilang Katun Outbound)." + loc + " Tanggal kegiatan: ... Jumlah peserta: ... orang.");
}

var SERVICES = [{"tag": "Corporate Outbound", "slug": "paket-outbound-team-building", "name": "Outbound Perusahaan / Corporate Outbound", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", "alt": "Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus Batu Malang", "desc": "Outbound perusahaan/corporate outbound dan gathering perusahaan dengan team building terstruktur, fasilitator, dan sesi refleksi — offroad tersedia sebagai aktivitas tambahan opsional.", "chips": ["Fasilitator team building", "Sesi refleksi", "Gathering perusahaan"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Karyawan", "slug": "paket-employee-gathering", "name": "Employee Gathering Malang", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", "alt": "Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", "desc": "Employee gathering untuk mencairkan sekat antar-divisi lewat fun games, team building ringan, dan aktivitas rombongan di Malang & Batu.", "chips": ["Untuk karyawan & divisi", "Fun games + team building"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Keluarga", "slug": "paket-family-gathering", "name": "Family Gathering Malang", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", "alt": "Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", "desc": "Family gathering ramah lintas usia dengan permainan keluarga dan pilihan aktivitas pendukung di Malang & Batu.", "chips": ["Ramah lintas usia", "Ritme santai"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Sekolah & Komunitas", "slug": "paket-outbound-sekolah-komunitas", "name": "Outbound Sekolah dan Komunitas", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", "alt": "Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", "desc": "Outbound sekolah, kampus, karang taruna, alumni, dan komunitas dengan format menyesuaikan tujuan pembinaan.", "chips": ["Sekolah & kampus", "Karang taruna & alumni"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Strategi Tim", "slug": "paket-paintball-50-peluru", "name": "Paintball 50 Peluru", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-paintball-beregu-di-arena-hutan-pinus.webp", "alt": "Ilustrasi rombongan bermain paintball beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound", "desc": "Paintball beregu 50 peluru per peserta di Coban Talun, Coban Putri, Coban Rais, atau Coban Rondo.", "chips": ["50 peluru per peserta", "Format beregu"], "locs": ["Coban Talun", "Coban Putri", "Coban Rais", "Coban Rondo"], "price": "Mulai Rp150.000/pax"}, {"tag": "War Game Airsoft", "slug": "paket-war-game-airsoft-gun", "name": "War Game (Air Soft Gun)", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-war-game-airsoft-gun-di-arena.webp", "alt": "Ilustrasi rombongan bermain war game airsoft gun di arena hutan pinus", "desc": "War game airsoft Malang untuk rombongan: strategi beregu, briefing keselamatan, dan perlengkapan permainan. Pilihan lokasi dikonfirmasi admin saat reservasi.", "chips": ["Format beregu", "Briefing keselamatan", "Lokasi dikonfirmasi admin"], "locs": [], "price": "Mulai Rp100.000/pax"}, {"tag": "Adrenalin Air", "slug": "paket-rafting-12-km", "name": "Rafting Sungai Brantas 12 km", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-rafting-sungai-brantas-kota-batu-bersama-pemandu.webp", "alt": "Ilustrasi rombongan rafting Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound", "desc": "Rafting khusus Sungai Brantas, Kota Batu, sepanjang 12 km — bisa digabung team building dan fun games dalam satu hari.", "chips": ["Jalur pengarungan 12 km", "Perlengkapan kegiatan"], "locs": ["Sungai Brantas, Kota Batu"], "price": "Rp225.000/pax"}, {"tag": "Aktivitas Pendukung", "slug": "paket-offroad-jeep-4x4", "name": "Offroad Jeep 4x4", "img": (window.__BASE__||"")+"img/umum/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "alt": "Jeep 4x4 kuning menerjang sungai berlumpur bersama peserta di Kota Batu", "desc": "Offroad Jeep 4x4 di Coban Talun, Bukit Jengkoang, atau Coban Rondo dengan driver berpengalaman dan briefing keselamatan.", "chips": ["Driver berpengalaman", "Briefing keselamatan", "Minimum 20 peserta"], "locs": ["Coban Talun", "Bukit Jengkoang", "Coban Rondo"], "price": "Mulai Rp200.000/pax"}, {"tag": "Menginap di Alam", "slug": "paket-camping-glamping", "name": "Camping dan Glamping Batu Malang", "img": (window.__BASE__||"")+"img/umum/ilustrasi-camping-dan-glamping-rombongan-di-hutan-pinus-batu.webp", "alt": "Ilustrasi camping dan glamping rombongan di hutan pinus Batu Malang", "desc": "Camping dan glamping rombongan di Coban Rondo, Coban Putri, atau Payung Pinus, bisa dirangkai outbound.", "chips": ["Bisa dirangkai outbound", "Untuk rombongan"], "locs": ["Coban Rondo", "Coban Putri", "Payung Pinus"], "price": "Harga hubungi admin"}, {"tag": "Outbound Pantai", "slug": "paket-outbound-pantai-malang-selatan", "name": "Outbound Pantai Malang Selatan", "img": (window.__BASE__||"")+"img/umum/ilustrasi-kegiatan-outbound-rombongan-bermain-permainan-tim-di-pantai.webp", "alt": "Ilustrasi outbound rombongan di pantai Malang Selatan", "desc": "Outbound rombongan di Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, atau Teluk Asmara, pesisir selatan Malang.", "chips": ["Permainan tim di pantai", "Fasilitator rombongan"], "locs": ["Kondangmerak", "Wedi Awu", "Goa Cina", "Ngliyep", "Teluk Asmara"], "price": "Harga hubungi admin"}, {"tag": "Pencair Suasana", "slug": "paket-outbound-fun-games", "name": "Outbound Fun Games", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", "alt": "Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", "desc": "Permainan kelompok ringan pencair suasana untuk gathering perusahaan, reuni, dan komunitas di Malang & Batu.", "chips": ["Fasilitator permainan", "Cocok lintas divisi"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Sehari Penuh", "slug": "paket-outbound-lengkap", "name": "Outbound Lengkap", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", "alt": "Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus Batu Malang", "desc": "Paket outbound menyeluruh untuk rombongan besar: fun games, team building, dan aktivitas luar ruang satu hari.", "chips": ["Rundown satu hari", "Untuk rombongan besar"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Kendali Sendiri", "slug": "paket-atv-adventure", "name": "ATV Adventure", "img": (window.__BASE__||"")+"img/umum/peserta-mengendarai-atv-merah-melewati-genangan-air-di-jalur.webp", "alt": "Peserta mengendarai ATV di jalur tanah", "desc": "Mengemudikan ATV sendiri di jalur khusus dengan pendampingan instruktur.", "chips": ["Jalur khusus ATV", "Pendampingan instruktur"], "locs": [], "price": "Harga hubungi admin"}, {"tag": "Ikon Jawa Timur", "slug": "paket-bromo-sunrise", "name": "Bromo Sunrise (Hardtop)", "img": (window.__BASE__||"")+"img/umum/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", "alt": "Rombongan peserta Gemilang Katun Outbound berfoto bersama Hardtop merah di lautan pasir Bromo dengan latar pegunungan", "desc": "Berangkat dini hari ke Bromo dengan Hardtop untuk matahari terbit, bisa dirangkai outbound di Batu.", "chips": ["Armada Hardtop", "Berangkat dini hari"], "locs": ["Bromo"], "price": "Harga hubungi admin"}, {"tag": "Sesuai Kebutuhan", "slug": "paket-custom-sekolah-kampus-eo", "name": "Paket Custom Sekolah / Kampus / EO", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", "alt": "Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", "desc": "Format custom mengikuti agenda sekolah, kampus, dan event organizer — terhubung layanan Sekolah dan Komunitas.", "chips": ["Desain format custom", "Menyesuaikan agenda"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Wilayah Tambahan", "slug": "paket-outbound-mojokerto", "name": "Paket Outbound Mojokerto", "img": (window.__BASE__||"")+"img/umum/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", "alt": "Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus", "desc": "Pilihan wilayah tambahan di Trawas dan Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo, dengan suasana seperti Batu dan Malang dan perjalanan lebih dekat. Kawasan utama kami tetap Malang dan Batu.", "chips": ["Trawas & Pacet", "Untuk rombongan perusahaan"], "locs": [], "price": "Mulai Rp85.000/pax"}];

var FAQS = [
  {q:"Berapa minimum peserta untuk booking?", a:"Minimum 20 peserta agar permainan dan dinamika kelompok berjalan optimal."},
  {q:"Bagaimana cara mengetahui harga paketnya?", a:"<p>Harga resmi Gemilang Katun Outbound: paket outbound Malang mulai Rp85.000/pax dan rafting Sungai Brantas Rp225.000/pax. Harga paintball mulai Rp150.000/pax, war game airsoft mulai Rp100.000/pax, dan offroad mulai Rp200.000/pax.</p><p>Semua paket Gemilang Katun Outbound berlaku dengan minimum 20 peserta. Harga Paket Outbound Malang mulai Rp85.000/pax, dengan nilai akhir yang disesuaikan dengan pilihan aktivitas dan fasilitas — sampaikan tanggal, jumlah peserta, dan anggaran rombongan Anda melalui WhatsApp 0822-1122-1909 (Alinda), dan kami bantu susun opsi yang paling sesuai.</p>"},
  {q:"Apakah harga Rp85.000/pax dapat disesuaikan dengan anggaran rombongan kami?", a:"<p>Tentu dapat disesuaikan. Harga Paket Outbound Malang mulai Rp85.000/pax untuk minimum 20 peserta.</p><p>Nilai akhir mengikuti pilihan aktivitas dan fasilitas, dan kami bantu susun opsinya mengikuti anggaran rombongan Anda — sampaikan anggaran yang tersedia kepada Alinda melalui WhatsApp 0822-1122-1909.</p><p>Penyesuaian anggaran kami lakukan dengan mengubah komposisi paket secara terbuka. Pilihan yang lebih ringkas memprioritaskan kebutuhan utama acara, sedangkan penambahan aktivitas atau fasilitas tercermin pada nilai penawaran.</p>"},
  {q:"Apakah beberapa aktivitas bisa digabung dalam satu hari?", a:"Bisa. Paket Outbound Malang dapat dirangkai dalam satu hari: team building, fun games, rafting 12 km, paintball 50 peluru, war game airsoft, camping dan glamping, outbound pantai, ATV, hingga offroad Jeep 4x4 sebagai aktivitas pendukung."},
  {q:"Di mana lokasi kegiatan dan titik kumpulnya?", a:"<p>Lokasi layanan Gemilang Katun Outbound tersebar sesuai jenis kegiatannya.</p><ul class=\"loc-list\" aria-label=\"Lokasi tiap layanan Gemilang Katun Outbound\"><li><b>Paintball</b><span>Coban Talun, Coban Putri, Coban Rais, dan Coban Rondo</span></li><li><b>War game airsoft</b><span>Lokasi dikonfirmasi admin saat reservasi</span></li><li><b>Rafting</b><span>Khusus Sungai Brantas, Kota Batu</span></li><li><b>Offroad</b><span>Coban Talun, Bukit Jengkoang, dan Coban Rondo</span></li><li><b>Camping dan glamping</b><span>Coban Rondo, Coban Putri, dan Payung Pinus</span></li><li><b>Outbound pantai Malang Selatan</b><span>Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, dan Teluk Asmara</span></li><li><b>Paket Outbound Mojokerto</b><span>Trawas dan Pacet; lokasi persis dikonfirmasi admin</span></li></ul><p>Paket Outbound Mojokerto melayani outbound Trawas dan outbound Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo. Feel kegiatannya sama seperti Batu dan Malang, tetapi lokasinya lebih dekat sehingga hemat energi dan waktu perjalanan.</p><p>Titik kumpul dan rundown final dikonfirmasi admin Gemilang Katun Outbound saat reservasi. Area kumpul dilengkapi parkir luas, toilet, musholla, dan kantin/cafe.</p>"},
  {q:"Apakah ada Paket Outbound Mojokerto di Trawas dan Pacet?", a:"<p>Ada. Gemilang Katun Outbound melayani Paket Outbound Mojokerto di Trawas dan Pacet, terutama untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo yang ingin feel seperti Batu dan Malang tetapi tetap dekat dengan lokasi mereka.</p><p>Harga mulai Rp85.000/pax untuk minimum 20 peserta, dengan nilai akhir yang disesuaikan dengan pilihan aktivitas, fasilitas, dan anggaran rombongan Anda. Lokasi persis kegiatan dikonfirmasi admin saat reservasi.</p>"},
  {q:"Kapan sebaiknya reservasi dilakukan?", a:"Reservasi disarankan 1–2 minggu sebelum tanggal kegiatan, terutama untuk akhir pekan dan musim liburan yang slotnya paling cepat penuh."},
  {q:"Bagaimana jika cuaca berubah pada hari pelaksanaan?", a:"Bila prakiraan cuaca berubah, admin menyampaikan penyesuaian alur kegiatan dan area berkumpul pengganti sebelum hari pelaksanaan. Dengan begitu panitia dapat memberi kabar yang jelas kepada peserta sejak awal."}
];

var SHOWCASE = [
  {img:(window.__BASE__||"")+"img/beranda/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", alt:"Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", cap:"<b>Outbound team building.</b> Aktivitas terstruktur bersama fasilitator dan sesi refleksi — fokus utama Paket Outbound Malang Gemilang Katun Outbound."},
  {img:(window.__BASE__||"")+"img/beranda/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", alt:"Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", cap:"<b>Fun games & gathering.</b> Permainan pencair suasana untuk corporate outbound, employee dan family gathering, sekolah, dan komunitas."},
  {img:(window.__BASE__||"")+"img/beranda/ilustrasi-rombongan-rafting-sungai-brantas-kota-batu-bersama-pemandu.webp", alt:"Ilustrasi rombongan rafting Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound", cap:"<b>Rafting Sungai Brantas.</b> Pengarungan 12 km di Kota Batu, Rp225.000/pax, bisa digabung rangkaian outbound satu hari."},
  {img:(window.__BASE__||"")+"img/beranda/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", alt:"Jeep 4x4 kuning menerjang sungai berlumpur bersama peserta Gemilang Katun Outbound", cap:"<b>Offroad Jeep 4x4.</b> Aktivitas pendukung yang bisa digabung ke rangkaian outbound — peserta duduk di belakang, driver yang bekerja."}
];

var GALLERY = [
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", cat:"outbound", label:"Outbound", cap:"Team building bersama fasilitator", alt:"Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", cat:"outbound", label:"Outbound", cap:"Fun games dan ice breaking rombongan", alt:"Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-rombongan-rafting-sungai-brantas-kota-batu-bersama-pemandu.webp", cat:"outbound", label:"Outbound", cap:"Rafting Sungai Brantas 12 km", alt:"Ilustrasi rombongan rafting Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-rombongan-bermain-paintball-beregu-di-arena-hutan-pinus.webp", cat:"outbound", label:"Outbound", cap:"Paintball beregu di hutan pinus", alt:"Ilustrasi rombongan bermain paintball beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-camping-dan-glamping-rombongan-di-hutan-pinus-batu.webp", cat:"outbound", label:"Outbound", cap:"Camping dan glamping rombongan", alt:"Ilustrasi camping dan glamping rombongan di hutan pinus Batu Malang bersama Gemilang Katun Outbound"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-kegiatan-outbound-rombongan-bermain-permainan-tim-di-pantai.webp", cat:"outbound", label:"Outbound", cap:"Outbound pantai Malang Selatan", alt:"Ilustrasi kegiatan outbound rombongan bermain permainan tim di pantai Malang Selatan bersama Gemilang Katun Outbound"},
  {img:(window.__BASE__||"")+"img/galeri/ilustrasi-rombongan-bermain-war-game-airsoft-gun-di-arena.webp", cat:"outbound", label:"Outbound", cap:"War game airsoft beregu", alt:"Ilustrasi rombongan bermain war game airsoft gun di arena hutan pinus bersama Gemilang Katun Outbound"},
  {img:(window.__BASE__||"")+"img/galeri/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", cat:"offroad", label:"Offroad Pendukung", cap:"Jeep kuning menerjang sungai berlumpur", alt:"Jeep 4x4 kuning Gemilang Katun Outbound menerjang sungai berlumpur di Kota Batu"},
  {img:(window.__BASE__||"")+"img/galeri/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", cat:"rombongan", label:"Rombongan", cap:"Konvoi rombongan di hutan pinus", alt:"Konvoi Jeep 4x4 membawa rombongan menyusuri jalur hutan pinus Kota Batu"},
  {img:(window.__BASE__||"")+"img/galeri/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", cat:"offroad", label:"Offroad Pendukung", cap:"Cipratan lumpur di jalur basah", alt:"Jeep 4x4 menerjang genangan lumpur dengan cipratan air besar di Kota Batu"},
  {img:(window.__BASE__||"")+"img/galeri/peserta-mengendarai-atv-merah-melewati-genangan-air-di-jalur.webp", cat:"atv", label:"ATV", cap:"ATV adventure jalur tanah", alt:"Peserta mengendarai ATV di jalur tanah kawasan Kota Batu"},
  {img:(window.__BASE__||"")+"img/galeri/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", cat:"rombongan", label:"Rombongan", cap:"Armada Jeep siap berangkat", alt:"Deretan Jeep 4x4 Gemilang Katun Outbound berbaris di area lumpur sebelum berangkat"},
  {img:(window.__BASE__||"")+"img/galeri/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", cat:"bromo", label:"Bromo", cap:"Panorama pagi kawasan Bromo", alt:"Panorama pagi kawasan Bromo dengan armada Hardtop Gemilang Katun Outbound"}
];

var POSTS = [
  {cat:"Panduan Panitia", date:"24 Desember 2026", img:(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", alt:"Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus Batu Malang", title:"Cara Memilih Paket Outbound Malang untuk Rombongan Perusahaan, Komunitas, dan Keluarga", sum:"Panduan lengkap memilih paket berdasarkan tujuan acara, jumlah peserta, dan kombinasi aktivitas — lengkap dengan tabel perbandingan dan FAQ."},
  {cat:"Harga & Paket", date:"18 Desember 2026", img:(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", alt:"Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus Batu Malang", title:"Apa Saja yang Memengaruhi Harga Paket Outbound Malang untuk Rombongan?", sum:"Harga resmi mulai Rp85.000/pax, minimum 20 peserta — serta lima faktor yang memengaruhi nilai akhir untuk rombongan Anda."},
  {cat:"Outbound Perusahaan", date:"11 Desember 2026", img:(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", alt:"Ilustrasi rombongan mengikuti outbound team building terstruktur bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus Batu Malang", title:"Outbound dan Team Building Malang untuk Gathering Perusahaan: Cara Menyusun Rundown-nya", sum:"Beda fun games dan team building, alur rundown satu hari, peran fasilitator, dan checklist panitia gathering perusahaan."},
  {cat:"Perbandingan Paket", date:"4 Desember 2026", img:(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-rafting-sungai-brantas-kota-batu-bersama-pemandu.webp", alt:"Ilustrasi rombongan rafting Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound", title:"Outbound + Rafting atau Paintball? Memilih Paket Kombinasi Satu Hari di Malang", sum:"Rafting 12 km vs paintball 50 peluru: bandingkan karakter, kebutuhan waktu, dan rombongan yang paling cocok untuk masing-masing."},
  {cat:"Tips Persiapan", date:"27 November 2026", img:(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-bermain-fun-games-dan-ice-breaking-bersama.webp", alt:"Ilustrasi rombongan bermain fun games dan ice breaking bersama fasilitator Gemilang Katun Outbound di hutan pinus Batu Malang", title:"Persiapan Ikut Outbound Malang: Pakaian, Perlengkapan, dan Hal yang Perlu Dikonfirmasi", sum:"Checklist pakaian dan perlengkapan peserta, briefing keselamatan, dokumentasi, dan hal yang wajib dikonfirmasi panitia ke admin."},
  {cat:"Panduan Wisata", date:"20 November 2026", img:(window.__BASE__||"")+"img/blog/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", alt:"Rombongan peserta Gemilang Katun Outbound berfoto bersama Hardtop merah di lautan pasir Bromo dengan latar pegunungan", title:"Outbound Malang atau Bromo Sunrise: Mana yang Cocok untuk Rombongan Anda?", sum:"Panorama dini hari dengan Hardtop vs outbound rombongan siang hari di Batu — bandingkan pengalaman, waktu, dan karakter perjalanannya."}
];

function pageHref(slug){ return slug.indexOf("paket-")===0 ? "paket/" + slug.replace(/^paket-/,"") + ".html" : slug + ".html"; }
function svcHTML(s, i){
  var chips = (s.locs||[]).concat(s.chips).map(function(c){ return "<li>" + c + "</li>"; }).join("");
  return '<div class="svc"><div class="num">' + ("0"+(i+1)).slice(-2) + '</div>' +
    '<div><div class="tag">' + s.tag + '</div><h3><a href="' + pageHref(s.slug) + '" data-page="' + s.slug + '">' + s.name + '</a></h3></div>' +
    '<div class="svc-desc"><p>' + s.desc + '</p><div class="price-tag">' + s.price + ' <span>· minimum 20 peserta</span></div><ul>' + chips + '</ul></div>' +
    '<div class="svc-actions">' +
    '<a class="btn btn-primary btn-sm" href="' + pageHref(s.slug) + '" data-page="' + s.slug + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(s.name, s.locs) + '">Tanya Paket Ini</a>' +
    '</div></div>';
}
var OFFICIAL = [{"name": "Outbound Perusahaan / Corporate Outbound", "desc": "Corporate outbound Malang dengan team building terstruktur, fasilitator, dan sesi refleksi untuk tujuan pembinaan perusahaan.", "slug": "paket-outbound-team-building", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Employee Gathering", "desc": "Gathering karyawan yang mencairkan sekat antar-divisi lewat fun games dan aktivitas rombongan.", "slug": "paket-employee-gathering", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Family Gathering", "desc": "Kumpul keluarga besar ramah lintas usia dengan permainan keluarga dan aktivitas pendukung.", "slug": "paket-family-gathering", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Gathering Perusahaan", "desc": "Gathering perusahaan yang menyeimbangkan keakraban, aktivitas rombongan, dan tujuan acara.", "slug": "paket-outbound-team-building", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Sekolah dan Komunitas", "desc": "Outbound sekolah, kampus, karang taruna, alumni, dan komunitas sesuai tujuan pembinaan.", "slug": "paket-outbound-sekolah-komunitas", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Paintball", "desc": "Paintball beregu 50 peluru per peserta di empat lokasi wisata alam Batu.", "slug": "paket-paintball-50-peluru", "locs": ["Coban Talun", "Coban Putri", "Coban Rais", "Coban Rondo"], "price": "Mulai Rp150.000/pax"}, {"name": "War Game (Air Soft Gun)", "desc": "War game airsoft gun untuk rombongan perusahaan, komunitas, dan sekolah — strategi beregu dengan briefing keselamatan. Pilihan lokasi dikonfirmasi admin saat reservasi.", "slug": "paket-war-game-airsoft-gun", "locs": [], "price": "Mulai Rp100.000/pax"}, {"name": "Rafting", "desc": "Rafting 12 km khusus Sungai Brantas, Kota Batu, bisa digabung team building dan fun games.", "slug": "paket-rafting-12-km", "locs": ["Sungai Brantas, Kota Batu"], "price": "Rp225.000/pax"}, {"name": "Offroad", "desc": "Offroad Jeep 4x4 dengan driver berpengalaman di tiga lokasi resmi Batu.", "slug": "paket-offroad-jeep-4x4", "locs": ["Coban Talun", "Bukit Jengkoang", "Coban Rondo"], "price": "Mulai Rp200.000/pax"}, {"name": "Camping dan Glamping", "desc": "Menginap di alam pegunungan Batu, bisa dirangkai outbound dan gathering rombongan.", "slug": "paket-camping-glamping", "locs": ["Coban Rondo", "Coban Putri", "Payung Pinus"], "price": "Harga hubungi admin"}, {"name": "Outbound Pantai Malang Selatan", "desc": "Permainan tim dan outbound rombongan di lima pantai pesisir selatan Malang.", "slug": "paket-outbound-pantai-malang-selatan", "locs": ["Kondangmerak", "Wedi Awu", "Goa Cina", "Ngliyep", "Teluk Asmara"], "price": "Harga hubungi admin"}];

function officialHTML(o, i){
  var locs = o.locs.length ? '<ul class="loc-chips">' + o.locs.map(function(c){ return "<li>" + c + "</li>"; }).join("") + "</ul>" : "";
  return '<div class="official-card"><div class="num">' + ("0"+(i+1)).slice(-2) + '</div>' +
    '<h3><a href="' + pageHref(o.slug) + '" data-page="' + o.slug + '">' + o.name + '</a></h3><p>' + o.desc + '</p>' + locs + '<div class="price-tag">' + o.price + ' <span>· minimum 20 peserta</span></div>' +
    '<span class="lp-card-actions"><a class="btn btn-primary btn-sm" href="' + pageHref(o.slug) + '" data-page="' + o.slug + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(o.name, o.locs) + '">Tanya Paket Ini</a></span></div>';
}
["homeOfficial","layananOfficial","tentangOfficial"].forEach(function(id){
  var el=document.getElementById(id); if(el) el.innerHTML = OFFICIAL.map(officialHTML).join("");
});
function pkgCardHTML(s){
  var locs = (s.locs||[]).length ? '<ul class="loc-chips">' + s.locs.map(function(c){ return "<li>" + c + "</li>"; }).join("") + "</ul>" : "";
  return '<div class="card"><img src="' + s.img + '" alt="' + s.alt + '" loading="lazy" />' +
    '<span class="card-body"><span class="meta"><span class="cat">' + s.tag + '</span></span>' +
    '<h3><a href="' + pageHref(s.slug) + '" data-page="' + s.slug + '">' + s.name + '</a></h3><p>' + s.desc + '</p>' + locs + '<div class="price-tag">' + s.price + ' <span>· minimum 20 peserta</span></div>' +
    '<span class="lp-card-actions"><a class="btn btn-primary btn-sm" href="' + pageHref(s.slug) + '" data-page="' + s.slug + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(s.name, s.locs) + '">Tanya Paket Ini</a></span></span></div>';
}
var tentangSvc=document.getElementById("tentangSvc"); if(tentangSvc) tentangSvc.innerHTML = SERVICES.map(pkgCardHTML).join("");
document.getElementById("homeSvc").innerHTML = SERVICES.map(svcHTML).join("");
document.getElementById("allSvc").innerHTML = SERVICES.map(svcHTML).join("");

document.getElementById("homeFaq").innerHTML = FAQS.map(function(f){
  return '<div class="acc-item"><button class="acc-btn" aria-expanded="false"><span>' + f.q + '</span><span class="plus">+</span></button><div class="acc-body">' + f.a + '</div></div>';
}).join("");
document.querySelectorAll(".acc-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    var item = btn.parentElement, wasOpen = item.classList.contains("open");
    document.querySelectorAll(".acc-item").forEach(function(i){ i.classList.remove("open"); i.querySelector(".acc-btn").setAttribute("aria-expanded","false"); });
    if(!wasOpen){ item.classList.add("open"); btn.setAttribute("aria-expanded","true"); }
  });
});

/* showcase */
var showIdx = 0;
function setShow(i){
  showIdx = (i + SHOWCASE.length) % SHOWCASE.length;
  var s = SHOWCASE[showIdx];
  var img = document.getElementById("showImg");
  img.src = s.img; img.alt = s.alt;
  document.getElementById("showCap").innerHTML = s.cap;
  document.querySelectorAll("[data-show]").forEach(function(t, j){ t.classList.toggle("active", j === showIdx); });
}
document.querySelectorAll("[data-show]").forEach(function(t){
  t.addEventListener("click", function(){ setShow(parseInt(t.getAttribute("data-show"), 10)); });
});
document.getElementById("showPrev").addEventListener("click", function(){ setShow(showIdx - 1); });
document.getElementById("showNext").addEventListener("click", function(){ setShow(showIdx + 1); });

/* gallery */
var galGrid = document.getElementById("galGrid");
function renderGal(filter){
  galGrid.innerHTML = GALLERY.filter(function(g){ return filter === "semua" || g.cat === filter; }).map(function(g){
    return '<button class="gal-item" data-full="' + g.img + '" data-cap="' + g.cap + '" data-alt="' + g.alt + '"><img src="' + g.img + '" alt="' + g.alt + '" loading="lazy" /><figcaption><span>' + g.label + '</span>' + g.cap + '</figcaption></button>';
  }).join("");
  galGrid.querySelectorAll(".gal-item").forEach(function(item){
    item.addEventListener("click", function(){
      var lb = document.getElementById("lightbox");
      var img = document.getElementById("lbImg");
      img.src = item.getAttribute("data-full");
      img.alt = item.getAttribute("data-alt");
      document.getElementById("lbCap").textContent = item.getAttribute("data-cap") + " — Gemilang Katun Outbound, Kota Batu";
      lb.classList.add("open");
    });
  });
}
renderGal("semua");
document.querySelectorAll("#galTabs .tab").forEach(function(t){
  t.addEventListener("click", function(){
    document.querySelectorAll("#galTabs .tab").forEach(function(x){ x.classList.remove("active"); });
    t.classList.add("active");
    renderGal(t.getAttribute("data-filter"));
  });
});
/* galeri mini landing page paket: klik untuk memperbesar */
document.querySelectorAll(".lp-gal-wrap .gal-item").forEach(function(item){
  item.addEventListener("click", function(){
    var lb = document.getElementById("lightbox");
    var img = document.getElementById("lbImg");
    img.src = item.getAttribute("data-full");
    img.alt = item.getAttribute("data-alt");
    document.getElementById("lbCap").textContent = item.getAttribute("data-cap") + " — Gemilang Katun Outbound, Kota Batu";
    lb.classList.add("open");
  });
});
var lightbox = document.getElementById("lightbox");
document.getElementById("lbClose").addEventListener("click", function(){ lightbox.classList.remove("open"); });
lightbox.addEventListener("click", function(e){ if(e.target === lightbox) lightbox.classList.remove("open"); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape") lightbox.classList.remove("open"); });

/* blog */
function cardHTML(p, i){
  return '<button class="card" data-open-article="' + i + '"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy" />' +
    '<span class="card-body"><span class="meta"><span class="cat">' + p.cat + '</span><span>' + p.date + '</span></span>' +
    '<h3>' + p.title + '</h3><p>' + p.sum + '</p><span class="more">Baca Selengkapnya →</span></span></button>';
}
document.getElementById("blogGrid").innerHTML = POSTS.map(cardHTML).join("");
document.querySelectorAll(".related-grid").forEach(function(grid){
  var cur = parseInt(grid.getAttribute("data-current"), 10);
  var picks = [1,2,3].map(function(k){ return (cur + k) % POSTS.length; });
  grid.innerHTML = picks.map(function(i){ return cardHTML(POSTS[i], i); }).join("");
});

/* ===== halaman artikel: TOC buka-tutup, FAQ akordeon, salin tautan ===== */
function setToc(toc, open){
  toc.classList.toggle("open", open);
  var head = toc.querySelector(".toc-head");
  if(head) head.setAttribute("aria-expanded", open ? "true" : "false");
}
document.querySelectorAll(".toc-head").forEach(function(head){
  head.addEventListener("click", function(){
    var toc = head.closest(".toc");
    setToc(toc, !toc.classList.contains("open"));
  });
});
document.querySelectorAll(".qa-q").forEach(function(btn){
  btn.addEventListener("click", function(){
    var item = btn.parentElement;
    var qa = item.parentElement;
    var wasOpen = item.classList.contains("open");
    qa.querySelectorAll(".qa-item").forEach(function(i){
      i.classList.remove("open");
      i.querySelector(".qa-q").setAttribute("aria-expanded", "false");
      i.querySelector(".qa-a").hidden = true;
    });
    if(!wasOpen){
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      item.querySelector(".qa-a").hidden = false;
    }
  });
});



/* salin tautan canonical artikel (Copy Link) */
document.querySelectorAll(".copy-link-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    var url = btn.getAttribute("data-copy-url");
    var label = btn.querySelector(".copy-link-text");
    function done(){
      btn.classList.add("copied");
      if(label) label.textContent = "Tautan tersalin";
      setTimeout(function(){
        btn.classList.remove("copied");
        if(label) label.textContent = "Copy Link";
      }, 2200);
    }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      try{ document.execCommand("copy"); }catch(e){}
      document.body.removeChild(ta);
      done();
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done).catch(fallback);
    }else{
      fallback();
    }
  });
});

/* router */
var META = {
  beranda:{t:"Paket Outbound Malang untuk Rombongan — Gemilang Katun Outbound", d:"Paket Outbound Malang & Batu oleh Gemilang Katun Outbound untuk perusahaan, komunitas, sekolah, dan keluarga. Harga mulai Rp85.000/pax untuk minimum 20 peserta, dan opsinya dapat disusun mengikuti anggaran rombongan Anda. WA 0822-1122-1909 (Alinda)."},
  tentang:{t:"Tentang Gemilang Katun Outbound — Provider Paket Outbound Malang", d:"Profil Gemilang Katun Outbound, Vendor Outbound Batu Malang: 11 layanan resmi, 16 pilihan paket, 180+ event sukses, dan FAQ. Reservasi WA 0822-1122-1909 (Alinda)."},
  layanan:{t:"Paket Outbound Malang Mulai Rp85.000/pax — Gemilang Katun Outbound", d:"Harga Paket Outbound Malang mulai Rp85.000/pax untuk minimum 20 peserta. Nilai akhir disesuaikan dengan pilihan aktivitas dan fasilitas, dan opsinya dapat disusun mengikuti anggaran rombongan Anda. Tabel harga resmi, simulasi 20/50/100 peserta, 11 layanan resmi."},
  galeri:{t:"Galeri Paket Outbound Malang & Batu — Gemilang Katun Outbound", d:"Foto asli kegiatan Paket Outbound Malang bersama Gemilang Katun Outbound: offroad Jeep 4x4, konvoi rombongan, ATV, dan Bromo sunrise di Batu, Malang."},
  blog:{t:"Blog Paket Outbound Malang — Panduan Panitia Rombongan", d:"Panduan memilih Paket Outbound Malang, harga resmi, rundown gathering perusahaan, dan persiapan rombongan dari Tim Gemilang Katun Outbound."},
  artikel:{t:"Cara Memilih Paket Outbound Malang untuk Rombongan", d:"Panduan memilih Paket Outbound Malang untuk perusahaan, komunitas, dan keluarga: perbandingan paket, rekomendasi, minimum 20 peserta, harga mulai Rp85.000/pax, FAQ."},
  "artikel-2":{t:"Harga Paket Outbound Malang Mulai Rp85.000/pax", d:"Harga resmi Paket Outbound Malang: outbound mulai Rp85.000/pax, war game mulai Rp100.000, paintball mulai Rp150.000, offroad mulai Rp200.000, rafting Rp225.000/pax. Minimum 20 peserta, dapat disesuaikan dengan anggaran rombongan."},
  "artikel-3":{t:"Outbound Team Building Malang untuk Gathering Perusahaan", d:"Cara menyusun rundown gathering perusahaan dengan Paket Outbound Malang: fun games vs team building, alur acara, fasilitator, dan checklist panitia."},
  "artikel-4":{t:"Outbound Malang + Rafting atau Paintball? Paket Kombinasi", d:"Perbandingan Paket Outbound Malang kombinasi rafting 12 km vs paintball 50 peluru: karakter, durasi, dan rombongan yang paling cocok."},
  "artikel-5":{t:"Persiapan Ikut Outbound Malang: Pakaian & Perlengkapan", d:"Checklist persiapan peserta dan panitia Paket Outbound Malang: pakaian siap kotor, pakaian ganti, briefing keselamatan, dan konfirmasi ke admin."},
  "artikel-6":{t:"Outbound Malang atau Bromo Sunrise untuk Rombongan?", d:"Perbandingan Paket Outbound Malang di Batu dan Bromo sunrise dengan Hardtop untuk rombongan: pengalaman, waktu, dan cara menggabungkannya."},
  "paket-outbound-team-building":{t:"Corporate Outbound & Gathering Perusahaan Malang", d:"Paket Outbound Malang corporate outbound dan gathering perusahaan: team building, fasilitator, sesi refleksi, opsi offroad. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-fun-games":{t:"Paket Outbound Fun Games Malang untuk Gathering", d:"Paket Outbound Malang fun games untuk gathering perusahaan, reuni, dan komunitas: fasilitator, briefing keselamatan, opsi offroad. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-lengkap":{t:"Paket Outbound Lengkap Malang untuk Rombongan Besar", d:"Paket Outbound Malang lengkap satu hari: fun games, team building, aktivitas luar ruang, opsi offroad Jeep 4x4. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-offroad-jeep-4x4":{t:"Offroad Coban Talun, Bukit Jengkoang, Coban Rondo — Malang", d:"Paket Outbound Malang offroad Jeep 4x4 di Coban Talun, Bukit Jengkoang, atau Coban Rondo. Driver berpengalaman, mulai Rp200.000/pax, minimum 20 peserta."},
  "paket-rafting-12-km":{t:"Rafting Sungai Brantas Kota Batu 12 km — Paket Outbound Malang", d:"Paket Outbound Malang rafting khusus Sungai Brantas Kota Batu 12 km, bisa digabung outbound atau offroad. Rp225.000/pax, minimum 20 peserta."},
  "paket-paintball-50-peluru":{t:"Paintball Coban Talun, Coban Putri, Coban Rais, Coban Rondo", d:"Paket Outbound Malang paintball 50 peluru beregu di Coban Talun, Coban Putri, Coban Rais, atau Coban Rondo. Mulai Rp150.000/pax, minimum 20 peserta."},
  "paket-atv-adventure":{t:"Paket ATV Adventure Malang & Batu untuk Rombongan", d:"Paket Outbound Malang dengan ATV adventure: mengemudi sendiri di jalur khusus didampingi instruktur. Harga hubungi admin, minimum 20 peserta."},
  "paket-bromo-sunrise":{t:"Paket Bromo Sunrise Hardtop dari Malang & Batu", d:"Paket Bromo sunrise dengan Hardtop berangkat dini hari untuk rombongan, bisa dirangkai Paket Outbound Malang. Harga hubungi admin, minimum 20 peserta."},
  "paket-custom-sekolah-kampus-eo":{t:"Paket Outbound Malang Custom Sekolah, Kampus & EO", d:"Paket Outbound Malang custom untuk sekolah, kampus, dan event organizer sesuai jumlah peserta dan agenda. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-employee-gathering":{t:"Employee Gathering Malang untuk Karyawan", d:"Paket Outbound Malang employee gathering: fun games, team building ringan, opsi offroad, paintball, rafting Brantas. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-family-gathering":{t:"Family Gathering Malang untuk Keluarga Besar", d:"Paket Outbound Malang family gathering ramah lintas usia: permainan keluarga, opsi offroad, camping, pantai selatan. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-sekolah-komunitas":{t:"Outbound Sekolah dan Komunitas Malang", d:"Paket Outbound Malang untuk sekolah, kampus, karang taruna, alumni, dan komunitas. Mulai Rp85.000/pax, minimum 20 peserta. WA 0822-1122-1909 (Alinda)."},
  "paket-camping-glamping":{t:"Camping dan Glamping Batu Malang: Coban Rondo, Payung Pinus", d:"Paket Outbound Malang camping dan glamping di Coban Rondo, Coban Putri, dan Payung Pinus. Harga hubungi admin, minimum 20 peserta."},
  "paket-outbound-pantai-malang-selatan":{t:"Outbound Pantai Malang Selatan: Kondangmerak–Teluk Asmara", d:"Paket Outbound Malang di pantai Malang Selatan: Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, Teluk Asmara. Harga hubungi admin, minimum 20 peserta."},
  "paket-war-game-airsoft-gun":{t:"War Game Airsoft Malang (Air Soft Gun) untuk Rombongan", d:"War game airsoft Malang dari Gemilang Katun Outbound: strategi beregu, briefing keselamatan, mulai Rp100.000/pax, minimum 20 peserta."},
  "paket-outbound-mojokerto":{t:"Paket Outbound Mojokerto di Trawas & Pacet — Gemilang Katun", d:"Paket Outbound Mojokerto di Trawas dan Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo. Pilihan wilayah tambahan dari Gemilang Katun Outbound, kawasan utama Malang dan Batu. Mulai Rp85.000/pax, minimum 20 peserta."},
  kontak:{t:"Kontak & Reservasi Paket Outbound Malang — Gemilang Katun", d:"Booking Paket Outbound Malang via WA 0822-1122-1909 (Alinda), Gemilang Katun Outbound. Area Batu, Malang, Pantai Malang Selatan, Bromo. Minimum 20 peserta."}
};
var PAGES = Object.keys(META);
var currentPage = "beranda";
function showPage(name, opts){
  if(PAGES.indexOf(name) === -1) name = "beranda";
  currentPage = name;
  PAGES.forEach(function(p){
    var el = document.getElementById("page-" + p);
    if(el) el.classList.toggle("active", p === name);
  });
  var navName = name.indexOf("artikel") === 0 ? "blog" : (name.indexOf("paket-") === 0 ? "layanan" : name);
  document.querySelectorAll("[data-nav]").forEach(function(a){
    a.classList.toggle("active", a.getAttribute("data-nav") === navName);
  });
  document.title = META[name].t;
  var md = document.getElementById("metaDesc");
  if(md) md.setAttribute("content", META[name].d);
  var CANON = {
    beranda:"https://paketoutboundmalang.biz.id/", tentang:"https://paketoutboundmalang.biz.id/tentang",
    layanan:"https://paketoutboundmalang.biz.id/layanan", galeri:"https://paketoutboundmalang.biz.id/galeri",
    blog:"https://paketoutboundmalang.biz.id/blog", kontak:"https://paketoutboundmalang.biz.id/kontak",
    artikel:"https://paketoutboundmalang.biz.id/artikel/cara-memilih-paket-outbound-malang",
    "artikel-2":"https://paketoutboundmalang.biz.id/artikel/faktor-harga-paket-outbound-malang",
    "artikel-3":"https://paketoutboundmalang.biz.id/artikel/outbound-team-building-malang-gathering-perusahaan",
    "artikel-4":"https://paketoutboundmalang.biz.id/artikel/outbound-rafting-atau-paintball-malang",
    "artikel-5":"https://paketoutboundmalang.biz.id/artikel/persiapan-ikut-outbound-malang",
    "artikel-6":"https://paketoutboundmalang.biz.id/artikel/outbound-malang-atau-bromo-sunrise"
  };
  var canonUrl = CANON[name] || ("https://paketoutboundmalang.biz.id/paket/" + name.replace(/^paket-/, ""));
  var cl = document.getElementById("canonicalLink");
  if(cl) cl.setAttribute("href", canonUrl);
  var og = document.getElementById("ogUrl");
  if(og) og.setAttribute("content", canonUrl);
  /* SEO/AEO/GEO: title, description, Open Graph, dan Twitter Card selalu
     mengikuti halaman aktif dengan canonical bersih tanpa .html. */
  function setMeta(id, val){ var el = document.getElementById(id); if(el) el.setAttribute("content", val); }
  setMeta("ogTitle", META[name].t); setMeta("ogDesc", META[name].d);
  setMeta("twTitle", META[name].t); setMeta("twDesc", META[name].d);
  setMeta("ogType", name.indexOf("artikel") === 0 ? "article" : "website");
  var OGIMG = {"beranda": [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Jeep 4x4 kuning menerjang sungai berlumpur pada Paket Outbound Malang oleh Gemilang Katun Outbound di kawasan hutan Batu"], "tentang": [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Jeep 4x4 kuning Gemilang Katun Outbound menerjang sungai berlumpur bersama peserta di Kota Batu"], "layanan": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", "Konvoi Jeep 4x4 Gemilang Katun Outbound membawa rombongan Paket Outbound Malang menyusuri jalur hutan pinus Kota Batu"], "galeri": [(window.__BASE__||"")+"img/blog/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", "Jeep 4x4 Paket Outbound Malang menerjang genangan lumpur dengan cipratan air besar bersama peserta di Kota Batu"], "blog": [(window.__BASE__||"")+"img/blog/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", "Deretan Jeep 4x4 Paket Outbound Malang berbaris di area lumpur Kota Batu siap membawa rombongan"], "kontak": [(window.__BASE__||"")+"img/blog/logo-gemilang-katun-outbound-vendor-outbound-batu-malang.webp", "Logo Gemilang Katun Outbound — Vendor Outbound Batu Malang, provider Paket Outbound Malang"], "artikel": [(window.__BASE__||"")+"img/blog/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", "Jeep 4x4 Paket Outbound Malang menerjang genangan lumpur dengan cipratan air besar di Kota Batu"], "artikel-2": [(window.__BASE__||"")+"img/blog/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", "Deretan Jeep 4x4 Paket Outbound Malang berbaris di area lumpur sebelum berangkat membawa rombongan"], "artikel-3": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", "Konvoi Jeep 4x4 membawa rombongan perusahaan menyusuri jalur hutan pinus Kota Batu"], "artikel-4": [(window.__BASE__||"")+"img/blog/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", "Jeep 4x4 menerjang genangan lumpur dengan cipratan air besar bersama peserta di Kota Batu"], "artikel-5": [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Jeep 4x4 kuning Paket Outbound Malang menerjang sungai berlumpur bersama peserta di Kota Batu"], "artikel-6": [(window.__BASE__||"")+"img/blog/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", "Rombongan peserta Gemilang Katun Outbound berfoto bersama Hardtop merah di lautan pasir Bromo dengan latar pegunungan"], "paket-offroad-jeep-4x4": [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Jeep 4x4 kuning Paket Outbound Malang menerjang sungai berlumpur bersama peserta di Kota Batu"], "paket-outbound-fun-games": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", "Konvoi Jeep 4x4 membawa rombongan menyusuri jalur hutan pinus Kota Batu"], "paket-outbound-team-building": [(window.__BASE__||"")+"img/blog/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", "Deretan Jeep 4x4 Paket Outbound Malang berbaris di area lumpur sebelum berangkat membawa rombongan"], "paket-outbound-lengkap": [(window.__BASE__||"")+"img/blog/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", "Jeep 4x4 menerjang genangan lumpur dengan cipratan air besar di Kota Batu"], "paket-rafting-12-km": [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Jeep 4x4 kuning Paket Outbound Malang menerjang sungai berlumpur di Kota Batu"], "paket-paintball-50-peluru": [(window.__BASE__||"")+"img/blog/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", "Deretan Jeep 4x4 Paket Outbound Malang berbaris siap membawa rombongan di Kota Batu"], "paket-atv-adventure": [(window.__BASE__||"")+"img/blog/peserta-mengendarai-atv-merah-melewati-genangan-air-di-jalur.webp", "Peserta mengendarai ATV di jalur tanah kawasan Kota Batu bersama Gemilang Katun Outbound"], "paket-bromo-sunrise": [(window.__BASE__||"")+"img/blog/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", "Rombongan peserta Gemilang Katun Outbound berfoto bersama Hardtop merah di lautan pasir Bromo dengan latar pegunungan"], "paket-custom-sekolah-kampus-eo": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", "Konvoi Jeep 4x4 membawa rombongan menyusuri jalur hutan pinus Kota Batu"], "paket-employee-gathering": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-membawa-rombongan-menyusuri-jalur-hutan-pinus.webp", "Konvoi Jeep 4x4 membawa rombongan menyusuri jalur hutan pinus Kota Batu"], "paket-family-gathering": [(window.__BASE__||"")+"img/blog/jeep-4x4-menerjang-genangan-lumpur-dengan-cipratan-air-besar.webp", "Jeep 4x4 menerjang genangan lumpur dengan cipratan air besar bersama peserta di Kota Batu"], "paket-outbound-sekolah-komunitas": [(window.__BASE__||"")+"img/blog/deretan-jeep-4x4-gemilang-katun-outbound-berbaris-di-area.webp", "Deretan Jeep 4x4 berbaris di area lumpur tepi sungai Kota Batu sebelum membawa rombongan"], "paket-camping-glamping": [(window.__BASE__||"")+"img/blog/ilustrasi-camping-dan-glamping-rombongan-di-hutan-pinus-batu.webp", "Ilustrasi suasana camping dan glamping rombongan di hutan pinus pegunungan Batu Malang saat senja"], "paket-outbound-pantai-malang-selatan": [(window.__BASE__||"")+"img/blog/ilustrasi-kegiatan-outbound-rombongan-bermain-permainan-tim-di-pantai.webp", "Ilustrasi kegiatan outbound rombongan bermain permainan tim di pantai Malang Selatan"], "paket-war-game-airsoft-gun": [(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-bermain-war-game-airsoft-gun-di-arena.webp", "Ilustrasi rombongan bermain war game airsoft gun di arena hutan pinus"], "paket-outbound-mojokerto": [(window.__BASE__||"")+"img/blog/ilustrasi-rombongan-mengikuti-outbound-team-building-terstruktur-bersama-fasilitator.webp", "Ilustrasi rombongan mengikuti outbound team building bersama fasilitator Gemilang Katun Outbound di lapangan hutan pinus"]};
  var ogPair = OGIMG[name] || [(window.__BASE__||"")+"img/blog/jeep-4x4-kuning-menerjang-sungai-berlumpur-di-kota-batu.webp", "Paket Outbound Malang oleh Gemilang Katun Outbound di Kota Batu"];
  var ogImgUrl = "https://paketoutboundmalang.biz.id/" + ogPair[0];
  var ogi = document.querySelector('meta[property="og:image"]');
  if(ogi) ogi.setAttribute("content", ogImgUrl);
  setMeta("ogImageAlt", ogPair[1]); setMeta("twImage", ogImgUrl); setMeta("twImageAlt", ogPair[1]);
  var mm = document.getElementById("mobileMenu");
  if(mm) mm.classList.remove("open");
  var bg = document.getElementById("burger");
  if(bg) bg.setAttribute("aria-expanded", "false");
  if(!opts || !opts.keepScroll){
    try { window.scrollTo({top: 0, left: 0, behavior: "instant"}); } catch(e) { window.scrollTo(0, 0); }
    if(document.documentElement) document.documentElement.scrollTop = 0;
    if(document.body) document.body.scrollTop = 0;
  }
}
function setHash(name){
  /* Hash hanya pelengkap alamat. Panel live Space (iframe sandbox) bisa
     menolak perubahan hash/history; tampilan halaman sudah berpindah lewat
     showPage(), jadi kegagalan di sini tidak boleh menggagalkan navigasi. */
  try { history.pushState(null, "", "#" + name); return; } catch(e) {}
  try { history.replaceState(null, "", "#" + name); } catch(e) {}
}
function goTo(name){
  showPage(name);
  setHash(name);
}
function route(){
  var hash = "";
  try { hash = (location.hash || "").replace("#", ""); } catch(e) {}
  showPage(window.__INITIAL_PAGE__ || ((PAGES.indexOf(hash) !== -1) ? hash : "beranda"));
}
window.addEventListener("hashchange", route);
window.addEventListener("popstate", route);

/* Navigasi internal ditangani klik secara eksplisit dan langsung menampilkan
   halaman tujuan. Jangan mengandalkan navigasi fragmen/hashchange bawaan
   browser: di panel live Space (iframe sandbox) klik <a href="#..."> bisa
   tidak memicu hashchange atau justru memuat ulang frame ke Beranda,
   sehingga halaman lain tidak pernah muncul. Handler delegasi ini mencakup
   menu utama, menu mobile, footer, breadcrumb, tombol kembali, tombol
   Detail Paket, judul paket, paket terkait, dan artikel terkait. */
document.addEventListener("click", function(e){
  if(e.defaultPrevented) return;
  if(e.button !== undefined && e.button !== 0) return;
  if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var t = e.target;
  if(t && t.nodeType !== 1) t = t.parentElement;
  if(!t || !t.closest) return;

  var card = t.closest("[data-open-article]");
  if(card){
    e.preventDefault();
    var idx = parseInt(card.getAttribute("data-open-article"), 10);
    var slugs = ["cara-memilih-paket-outbound-malang","faktor-harga-paket-outbound-malang","outbound-team-building-malang-gathering-perusahaan","outbound-rafting-atau-paintball-malang","persiapan-ikut-outbound-malang","outbound-malang-atau-bromo-sunrise"];
    window.location.href = (window.__BASE__ || "") + "artikel/" + slugs[idx] + ".html";
    return;
  }

  var a = t.closest('a[data-page], a[href^="#"]');
  if(!a) return;
  var name = a.getAttribute("data-page") || (a.getAttribute("href") || "").replace("#", "");
  if(PAGES.indexOf(name) === -1) return;
  e.preventDefault();

  var scrollId = a.getAttribute("data-scroll");
  if(scrollId){
    if(currentPage !== name){ showPage(name, {keepScroll: true}); setHash(name); }
    /* TOC menutup otomatis setelah item dipilih, lalu halaman bergulir
       ke subjudul tujuan (menunggu animasi tutup agar posisi akhir tepat). */
    var toc = a.closest(".toc");
    var wasOpen = toc && toc.classList.contains("open");
    if(wasOpen) setToc(toc, false);
    var el = document.getElementById(scrollId);
    if(el){
      window.setTimeout(function(){
        try { el.scrollIntoView({behavior: "smooth", block: "start"}); }
        catch(err) { el.scrollIntoView(); }
      }, wasOpen ? 380 : 30);
    }
    return;
  }
  goTo(name);
});
var burger = document.getElementById("burger");
var mobileSubToggle = document.getElementById("mobileSubToggle");
var mobileHasSub = document.getElementById("mobileHasSub");
function setMobileSub(open){
  if(mobileHasSub) mobileHasSub.classList.toggle("open", !!open);
  if(mobileSubToggle) mobileSubToggle.setAttribute("aria-expanded", open ? "true" : "false");
}
if(mobileSubToggle) mobileSubToggle.addEventListener("click", function(){
  setMobileSub(!(mobileHasSub && mobileHasSub.classList.contains("open")));
});
if(burger) burger.addEventListener("click", function(){
  var menu = document.getElementById("mobileMenu");
  var open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
  if(open){ setMobileSub(false); menu.scrollTop = 0; }
});
route();
var backToTopBtn = document.getElementById("backToTop");
function toggleBackToTop(){
  var y = window.scrollY || document.documentElement.scrollTop || 0;
  backToTopBtn.classList.toggle("show", y > 400);
}
window.addEventListener("scroll", toggleBackToTop, {passive: true});
toggleBackToTop();
backToTopBtn.addEventListener("click", function(){
  var smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { window.scrollTo({top: 0, left: 0, behavior: smooth ? "smooth" : "auto"}); }
  catch(e) { window.scrollTo(0, 0); }
});

/* contact form -> WhatsApp */
document.getElementById("waForm").addEventListener("submit", function(e){
  e.preventDefault();
  var nama = document.getElementById("fNama").value.trim();
  var tanggal = document.getElementById("fTanggal").value;
  var peserta = document.getElementById("fPeserta").value.trim();
  var paket = document.getElementById("fPaket").value;
  var catatan = document.getElementById("fCatatan").value.trim();
  var tglText = "...";
  if(tanggal){
    var d = new Date(tanggal + "T00:00:00");
    tglText = d.toLocaleDateString("id-ID", {weekday:"long", day:"numeric", month:"long", year:"numeric"});
  }
  var msg = "Halo Alinda, saya " + (nama || "...") + " ingin bertanya tentang Paket Outbound Malang (Gemilang Katun Outbound).\n" +
    "Paket: " + paket + "\n" +
    "Tanggal kegiatan: " + tglText + "\n" +
    "Jumlah peserta: " + (peserta || "...") + " orang" +
    (catatan ? "\nCatatan: " + catatan : "") +
    "\nMohon info ketersediaan dan penawarannya. Terima kasih.";
  window.open(waLink(msg), "_blank");
});

/* ===== floating logo + starfield ===== */
/* Background scene only (nebula, glowing arc, soft shadow glow);
   the square Gemilang Katun Outbound logo ([gambar])
   is layered on top in the markup, floating via the .logo-float animation. */
function logoSceneSVG(id){
  return '<svg viewBox="0 0 560 420" fill="none" aria-hidden="true">' +
  '<defs>' +
  '<linearGradient id="arc' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f5a623"/><stop offset=".5" stop-color="#d6336c"/><stop offset="1" stop-color="#f5a623"/></linearGradient>' +
  '<radialGradient id="neb' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d6336c" stop-opacity=".5"/><stop offset="1" stop-color="#d6336c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="shadow' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f5a623" stop-opacity=".75"/><stop offset=".55" stop-color="#d6336c" stop-opacity=".45"/><stop offset="1" stop-color="#d6336c" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<ellipse cx="280" cy="200" rx="265" ry="180" fill="url(#neb' + id + ')"/>' +
  '<ellipse cx="280" cy="535" rx="335" ry="152" fill="#560f1e"/>' +
  '<ellipse cx="280" cy="535" rx="335" ry="152" fill="none" stroke="url(#arc' + id + ')" stroke-width="3.5"/>' +
  '' +
  '<g fill="#f2c078"><circle cx="70" cy="70" r="2.4"/><circle cx="120" cy="38" r="1.7"/><circle cx="470" cy="55" r="2.6"/><circle cx="512" cy="120" r="1.8"/><circle cx="430" cy="28" r="1.6"/><circle cx="45" cy="160" r="1.8"/><circle cx="525" cy="215" r="2.2"/></g>' +
  '<g stroke="#fbe3c2" stroke-width="2" stroke-linecap="round"><path d="M92 118v14M85 125h14"/><path d="M488 168v12M482 174h12"/><path d="M382 66v11M376.5 71.5h11"/></g>' +
  '<ellipse class="logo-glow" cx="280" cy="404" rx="185" ry="17" fill="url(#shadow' + id + ')"/>' +
  '</svg>';
}
document.getElementById("heroLogo").insertAdjacentHTML("afterbegin", logoSceneSVG("H"));
document.getElementById("ctaLogo").insertAdjacentHTML("afterbegin", logoSceneSVG("C"));

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function makeStars(container, count){
  if(!container) return;
  var layer = document.createElement("div");
  layer.className = "stars";
  layer.setAttribute("aria-hidden", "true");
  var colors = ["#ffffff", "#ffffff", "#f2c078", "#fbbf24", "#fde68a"];
  var html = "";
  for(var i = 0; i < count; i++){
    var size = (Math.random() * 2.2 + 1).toFixed(1);
    html += '<span class="star" style="left:' + (Math.random()*100).toFixed(2) + '%;top:' + (Math.random()*100).toFixed(2) +
      '%;width:' + size + 'px;height:' + size + 'px;background:' + colors[i % colors.length] +
      ';animation-duration:' + (Math.random()*3 + 2).toFixed(2) + 's;animation-delay:' + (Math.random()*4).toFixed(2) + 's"></span>';
  }
  layer.innerHTML = html;
  container.insertBefore(layer, container.firstChild);
  return layer;
}
var smallScreen = window.innerWidth < 700;
var heroStars = makeStars(document.querySelector(".hero"), smallScreen ? 45 : 95);
makeStars(document.getElementById("homeCta"), smallScreen ? 30 : 60);
document.querySelectorAll(".page-hero, .lp-hero").forEach(function(h){ makeStars(h, smallScreen ? 14 : 28); });
document.querySelectorAll(".cta:not(#homeCta)").forEach(function(c){ makeStars(c, smallScreen ? 16 : 32); });

var animToggle = document.getElementById("animToggle");
function setAnimPaused(paused){
  document.body.classList.toggle("anim-paused", paused);
  animToggle.setAttribute("aria-pressed", paused ? "true" : "false");
  animToggle.setAttribute("aria-label", paused ? "Putar animasi bintang dan logo melayang" : "Jeda animasi bintang dan logo melayang");
  document.getElementById("animIconPause").style.display = paused ? "none" : "";
  document.getElementById("animIconPlay").style.display = paused ? "" : "none";
}
animToggle.addEventListener("click", function(){ setAnimPaused(!document.body.classList.contains("anim-paused")); });
if(reduceMotion) setAnimPaused(true);

var heroEl = document.querySelector(".hero");
if(heroEl && !reduceMotion && window.matchMedia("(pointer: fine)").matches){
  heroEl.addEventListener("mousemove", function(e){
    if(document.body.classList.contains("anim-paused")) return;
    var r = heroEl.getBoundingClientRect();
    var dx = (e.clientX - r.left) / r.width - .5;
    var dy = (e.clientY - r.top) / r.height - .5;
    if(heroStars) heroStars.style.transform = "translate(" + (dx * -12) + "px," + (dy * -8) + "px)";
    var hj = document.getElementById("heroLogo");
    if(hj) hj.style.transform = "translate(" + (dx * 10) + "px," + (dy * 7) + "px)";
  });
  heroEl.addEventListener("mouseleave", function(){
    if(heroStars) heroStars.style.transform = "";
    var hj = document.getElementById("heroLogo");
    if(hj) hj.style.transform = "";
  });
}

route();


/* --- Navigasi halaman nyata (versi deploy) --- */
document.addEventListener("click", function(e){
  if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  var t = e.target;
  if(t && t.nodeType !== 1) t = t.parentElement;
  if(!t || !t.closest) return;
  var a = t.closest("a[data-page]");
  if(!a || a.getAttribute("data-scroll")) return;
  var href = a.getAttribute("href") || "";
  if(href.indexOf(".html") === -1) return;
  e.stopPropagation();
  if((location.protocol === "http:" || location.protocol === "https:") && location.hostname !== "localhost" && location.hostname !== "127.0.0.1"){
    e.preventDefault();
    var clean = href.replace(/index\.html$/, "").replace(/\.html$/, "");
    window.location.href = clean === "" ? "./" : clean;
  }
}, true);
