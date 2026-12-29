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

var WA = "https://wa.me/6282211221909?text=";
function waLink(msg){ return WA + encodeURIComponent(msg); }
function waPaket(nama, locs){
var loc = (locs && locs.length) ? " Lokasi pilihan: " + locs.join(" / ") + " (sebutkan pilihanmu)." : "";
return waLink("Halo Alinda, saya ingin bertanya tentang " + nama + " (Paket Outbound Malang — Gemilang Katun Outbound)." + loc + " Tanggal kegiatan: ... Jumlah peserta: ... orang.");
}

var SERVICES = [{"tag": "Corporate Outbound", "slug": "paket-outbound-perusahaan-malang", "name": "Paket Outbound Perusahaan Malang & Batu", "img": (window.__BASE__||"")+"img/layanan/corporate-team-building-batu-rombongan-mengikuti-team-building-terstruktur.webp", "alt": "Paket Outbound Perusahaan Malang & Batu — rombongan karyawan mengikuti corporate outbound dan team building terstruktur bersama Gemilang Katun Outbound di Batu Malang", "desc": "Corporate outbound di Malang dan Batu untuk perusahaan: team building terstruktur, fasilitator, sesi refleksi, dan kelompok lintas divisi. Paintball, rafting, dan Offroad Jeep 4x4 tersedia sebagai paket kombo/gabungan.", "chips": ["Fasilitator team building", "Sesi refleksi", "Kelompok lintas divisi"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Perusahaan", "slug": "paket-gathering-perusahaan-malang", "name": "Paket Gathering Perusahaan Malang & Batu", "img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-gathering-batu-malang-rombongan-perusahaan-dan.webp", "alt": "Paket Gathering Perusahaan Malang & Batu — rombongan perusahaan mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang", "desc": "Gathering perusahaan di Malang dan Batu yang menyeimbangkan keakraban, fun games, team building, dan agenda resmi perusahaan. Dapat dikombinasikan dengan paintball, rafting, maupun Offroad Jeep 4x4.", "chips": ["Fun games & team building", "Agenda perusahaan", "Paket kombo/gabungan"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Pembinaan Tim", "slug": "paket-outbound-team-building", "name": "Paket Outbound Team Building Malang & Batu", "img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-team-building-batu-rombongan-mengikuti-team.webp", "alt": "Paket Outbound Team Building Malang & Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang", "desc": "Team building umum untuk perusahaan, organisasi, dan komunitas: tantangan kelompok terstruktur, fasilitator, dan sesi refleksi. Formatnya disesuaikan dengan tujuan pembinaan rombongan.", "chips": ["Fasilitator team building", "Sesi refleksi", "Tujuan pembinaan"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Karyawan", "slug": "paket-employee-gathering", "name": "Employee Gathering Malang", "img": (window.__BASE__||"")+"img/blog/corporate-outbound-dan-gathering-batu-rombongan-perusahaan-dan-komunitas.webp", "alt": "Corporate Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang", "desc": "Employee gathering untuk mencairkan sekat antar-divisi lewat fun games, team building ringan, dan aktivitas rombongan di Malang & Batu. Dapat dikombinasikan dengan Offroad Jeep 4x4, paintball, maupun rafting.", "chips": ["Untuk karyawan & divisi", "Fun games + team building"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Keluarga", "slug": "paket-family-gathering", "name": "Family Gathering Malang", "img": (window.__BASE__||"")+"img/layanan/paket-gathering-perusahaan-malang-amp-batu-rombongan-perusahaan-mengikuti.webp", "alt": "Paket Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang", "desc": "Family gathering ramah lintas usia dengan permainan keluarga di Malang & Batu. Dapat dikombinasikan dengan Offroad Jeep 4x4, paintball, maupun rafting sesuai usia dan kondisi peserta.", "chips": ["Ramah lintas usia", "Ritme santai"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Gathering Menginap 2D1N", "slug": "paket-outbound-gathering-menginap-2d1n", "name": "Paket Outbound Gathering Menginap 2D1N", "img": (window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "alt": "Paket Outbound Gathering Menginap 2D1N — rombongan mengikuti gathering dan team building bersama Gemilang Katun Outbound di Batu Malang", "desc": "Gathering dan outbound 2 hari 1 malam untuk rombongan di Malang dan Batu. Penginapan serta fasilitas disesuaikan dengan kebutuhan dan anggaran rombongan.", "chips": ["2 hari 1 malam", "Rundown disusun admin"], "locs": [], "price": "Mulai Rp325.000/pax"}, {"tag": "Sekolah & Komunitas", "slug": "paket-outbound-sekolah-komunitas", "name": "Outbound Sekolah dan Komunitas", "img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-team-building-batu-rombongan-mengikuti-outbound.webp", "alt": "Paket Outbound dan Team Building Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang", "desc": "Outbound sekolah, kampus, karang taruna, alumni, dan komunitas dengan format menyesuaikan tujuan pembinaan.", "chips": ["Sekolah & kampus", "Karang taruna & alumni"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Strategi Tim", "slug": "paket-paintball-50-peluru", "name": "Paintball 50 Peluru", "img": (window.__BASE__||"")+"img/layanan/paket-paintball-batu-peserta-bermain-paintball-dan-war-game.webp", "alt": "Paket Paintball Batu — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound", "desc": "Paintball beregu 50 peluru per peserta, diprioritaskan di Coban Rondo, Coban Putri, dan Payung Pinus; Coban Talun dan Coban Rais juga tersedia. Coban Rondo aman untuk bus besar, sedangkan Coban Talun dan Coban Putri memakai shuttle.", "chips": ["50 peluru per peserta", "Format beregu"], "locs": ["Coban Rondo", "Coban Putri", "Payung Pinus", "Coban Talun", "Coban Rais"], "price": "Mulai Rp150.000/pax"}, {"tag": "War Game Airsoft", "slug": "paket-war-game-airsoft-gun", "name": "War Game (Air Soft Gun)", "img": (window.__BASE__||"")+"img/layanan/war-game-malang-peserta-bermain-paintball-dan-war-game.webp", "alt": "War Game Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound", "desc": "War game airsoft Malang untuk rombongan: 200 peluru, sudah include outbound, strategi beregu, dan briefing keselamatan. Pilihan lokasi dikonfirmasi admin saat reservasi.", "chips": ["200 peluru", "Include outbound", "Briefing keselamatan"], "locs": [], "price": "Rp150.000/pax"}, {"tag": "Adrenalin Air", "slug": "paket-rafting-12-km", "name": "Rafting Sungai Brantas 12 km", "img": (window.__BASE__||"")+"img/blog/arung-jeram-seru-sungai-brantas-batu-malang-rombongan-rafting.webp", "alt": "Arung Jeram Seru Sungai Brantas Batu Malang — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound", "desc": "Rafting khusus Sungai Brantas, Kota Batu, sepanjang 12 km. Bisa dipesan tersendiri, atau dijadikan paket kombo/gabungan dengan Offroad Jeep 4x4, outbound, team building, maupun gathering.", "chips": ["Jalur pengarungan 12 km", "Perlengkapan kegiatan"], "locs": ["Sungai Brantas, Kota Batu"], "price": "Rp225.000/pax"}, {"tag": "Offroad Jeep 4X4", "slug": "paket-offroad-jeep-4x4", "name": "Offroad Jeep 4x4", "img": (window.__BASE__||"")+"img/layanan/fun-offroad-batu-malang-armada-jeep-4x4-gemilang-katun.webp", "alt": "Fun Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang", "desc": "Offroad Jeep 4x4 di Coban Talun, Bukit Jengkoang, atau Coban Rondo dengan driver berpengalaman dan briefing keselamatan. Bisa dipesan tersendiri, atau dijadikan paket kombo/gabungan dengan paintball, rafting, outbound, team building, maupun gathering.", "chips": ["Driver berpengalaman", "Briefing keselamatan", "Minimum 20 peserta"], "locs": ["Coban Talun", "Bukit Jengkoang", "Coban Rondo"], "price": "Mulai Rp200.000/pax"}, {"tag": "Menginap di Alam", "slug": "paket-camping-glamping", "name": "Camping dan Glamping Batu Malang", "img": (window.__BASE__||"")+"img/layanan/paket-camping-dan-glamping-batu-tenda-camping-dan-glamping.webp", "alt": "Paket Camping dan Glamping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound", "desc": "Camping dan glamping rombongan dengan prioritas Coban Rondo, lalu Coban Putri, kemudian Payung Pinus sebagai mitra; bisa dirangkai outbound.", "chips": ["Prioritas Coban Rondo", "Bus besar aman di Coban Rondo"], "locs": ["Coban Rondo (prioritas)", "Coban Putri (shuttle)", "Payung Pinus (mitra)"], "price": "Harga hubungi admin"}, {"tag": "Outbound Pantai", "slug": "paket-outbound-pantai-malang-selatan", "name": "Outbound Pantai Malang Selatan", "img": (window.__BASE__||"")+"img/layanan/paket-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound-dan.webp", "alt": "Paket Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound", "desc": "Outbound rombongan yang bisa dipesan tersendiri di Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, atau Teluk Asmara, pesisir selatan Malang.", "chips": ["Permainan tim di pantai", "Fasilitator rombongan"], "locs": ["Kondangmerak", "Wedi Awu", "Goa Cina", "Ngliyep", "Teluk Asmara"], "price": "Mulai Rp115.000/pax"}, {"tag": "Pencair Suasana", "slug": "paket-outbound-fun-games", "name": "Outbound Fun Games", "img": (window.__BASE__||"")+"img/layanan/seru-dan-kompak-outbound-batu-rombongan-mengikuti-outbound-dan.webp", "alt": "Seru dan Kompak Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang", "desc": "Permainan kelompok ringan pencair suasana untuk gathering perusahaan, reuni, dan komunitas di Malang & Batu.", "chips": ["Fasilitator permainan", "Cocok lintas divisi"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Sehari Penuh", "slug": "paket-outbound-lengkap", "name": "Outbound Lengkap", "img": (window.__BASE__||"")+"img/layanan/paket-outbound-batu-malang-rombongan-mengikuti-outbound-dan-fun.webp", "alt": "Paket Outbound Batu Malang — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang", "desc": "Paket outbound menyeluruh untuk rombongan besar: fun games, team building, dan aktivitas luar ruang satu hari.", "chips": ["Rundown satu hari", "Untuk rombongan besar"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Kendali Sendiri", "slug": "paket-atv-adventure", "name": "ATV Adventure", "img": (window.__BASE__||"")+"img/layanan/atv-adventure-batu-malang-peserta-mengendarai-atv-di-jalur.webp", "alt": "ATV Adventure Batu Malang — peserta mengendarai ATV di jalur tanah dan sungai dengan pendampingan instruktur bersama Gemilang Katun Outbound", "desc": "Mengemudikan ATV sendiri di jalur khusus dengan pendampingan instruktur.", "chips": ["Jalur khusus ATV", "Pendampingan instruktur"], "locs": [], "price": "Harga hubungi admin"}, {"tag": "Ikon Jawa Timur", "slug": "paket-bromo-sunrise", "name": "Paket Wisata Bromo (Sunrise Hardtop)", "img": (window.__BASE__||"")+"img/layanan/sewa-jeep-dan-outbound-bromo-rombongan-gathering-dan-outbound.webp", "alt": "Sewa Jeep dan Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo", "desc": "Paket Wisata Bromo berangkat dini hari dengan Hardtop untuk matahari terbit, bisa dirangkai outbound di Batu. Tersedia juga Paket Outbound Gathering dan Team Building di Bromo, harga via Admin.", "chips": ["Armada Hardtop", "Berangkat dini hari", "Gathering & team building di Bromo via Admin"], "locs": ["Bromo"], "price": "Mulai Rp350.000/pax"}, {"tag": "Sesuai Kebutuhan", "slug": "paket-custom-sekolah-kampus-eo", "name": "Paket Custom Sekolah / Kampus / EO", "img": (window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "alt": "Gathering dan Team Building Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang", "desc": "Format custom mengikuti agenda sekolah, kampus, dan event organizer — terhubung layanan Sekolah dan Komunitas.", "chips": ["Desain format custom", "Menyesuaikan agenda"], "locs": [], "price": "Mulai Rp85.000/pax"}, {"tag": "Wilayah Tambahan", "slug": "paket-outbound-mojokerto", "name": "Paket Outbound Mojokerto", "img": (window.__BASE__||"")+"img/blog/gathering-dan-outbound-batu-rombongan-mengikuti-outbound-dan-fun.webp", "alt": "Gathering dan Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang", "desc": "Pilihan wilayah tambahan di Trawas dan Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo, dengan suasana seperti Batu dan Malang dan perjalanan lebih dekat. Kawasan utama kami tetap Malang dan Batu.", "chips": ["Trawas & Pacet", "Untuk rombongan perusahaan"], "locs": [], "price": "Mulai Rp85.000/pax"}];

var FAQS = [
  {q:"Berapa minimum peserta untuk booking?", a:"Minimum 20 peserta agar permainan dan dinamika kelompok berjalan optimal."},
  {q:"Bagaimana cara mengetahui harga paketnya?", a:"<p>Harga Paket Outbound Malang mulai Rp85.000/pax untuk minimum 20 peserta, dan daftar harga resmi tiap paket ada di Ringkasan Paket Outbound Malang di atas serta halaman Layanan & Paket. Nilai akhir disesuaikan dengan aktivitas dan fasilitas, lalu dikunci sebagai harga pada invoice berdasarkan persetujuan sebelum acara — sampaikan tanggal, jumlah peserta, dan anggaran Anda ke Alinda via WhatsApp 0822-1122-1909.</p>"},
  {q:"Apakah harga Rp85.000/pax dapat disesuaikan dengan anggaran rombongan kami?", a:"<p>Tentu dapat disesuaikan. Harga Paket Outbound Malang mulai Rp85.000/pax untuk minimum 20 peserta.</p><p>Nilai akhir mengikuti pilihan aktivitas dan fasilitas, dan kami bantu susun opsinya mengikuti anggaran rombongan Anda — sampaikan anggaran yang tersedia kepada Alinda melalui WhatsApp 0822-1122-1909.</p><p>Penyesuaian anggaran kami lakukan dengan mengubah komposisi paket secara terbuka. Pilihan yang lebih ringkas memprioritaskan kebutuhan utama acara, sedangkan penambahan aktivitas atau fasilitas tercermin pada nilai penawaran.</p>"},
  {q:"Apakah beberapa aktivitas bisa digabung dalam satu hari?", a:"Bisa—fokus utama tetap Paket Outbound Malang dan Batu, sedangkan paintball, rafting, dan Offroad Jeep 4x4 juga bisa dipesan tersendiri. Kombinasinya fleksibel, misalnya paintball+offroad, offroad+rafting, atau gathering+offroad/paintball/rafting, dengan rundown satu hari yang disusun admin."},
  {q:"Di mana lokasi kegiatan dan titik kumpulnya?", a:"<p>Lokasi layanan Gemilang Katun Outbound tersebar sesuai jenis kegiatannya.</p><ul class=\"loc-list\" aria-label=\"Lokasi tiap layanan Gemilang Katun Outbound\"><li><b>Paintball</b><span>Prioritas Coban Rondo, Coban Putri, dan Payung Pinus; juga Coban Talun dan Coban Rais (Talun/Putri shuttle, Rais juga bisa outbound)</span></li><li><b>War game airsoft</b><span>Lokasi dikonfirmasi admin saat reservasi</span></li><li><b>Rafting</b><span>Khusus Sungai Brantas, Kota Batu</span></li><li><b>Offroad</b><span>Coban Talun, Bukit Jengkoang, dan Coban Rondo</span></li><li><b>Camping dan glamping</b><span>Prioritas Coban Rondo, lalu Coban Putri (shuttle), kemudian Payung Pinus (mitra)</span></li><li><b>Outbound pantai Malang Selatan</b><span>Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, dan Teluk Asmara</span></li><li><b>Paket Outbound Mojokerto</b><span>Trawas dan Pacet; lokasi persis dikonfirmasi admin</span></li></ul><p>Paket Outbound Mojokerto melayani outbound Trawas dan outbound Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo. Feel kegiatannya sama seperti Batu dan Malang, tetapi lokasinya lebih dekat sehingga hemat energi dan waktu perjalanan.</p><p>Titik kumpul dan rundown final dikonfirmasi admin Gemilang Katun Outbound saat reservasi, dengan area kumpul dilengkapi parkir luas, toilet, musholla, dan kantin/cafe. Coban Rondo dapat menampung 1000+ peserta outbound, akses bus besar aman, lapangan paintball dan toilet banyak, serta bisa untuk camping rombongan besar.</p>"},
  {q:"Apakah ada Paket Outbound Mojokerto di Trawas dan Pacet?", a:"<p>Ada. Gemilang Katun Outbound melayani Paket Outbound Mojokerto di Trawas dan Pacet, terutama untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo yang ingin feel seperti Batu dan Malang tetapi tetap dekat dengan lokasi mereka.</p><p>Harga mulai Rp85.000/pax untuk minimum 20 peserta, dengan nilai akhir yang disesuaikan dengan pilihan aktivitas, fasilitas, dan anggaran rombongan Anda. Lokasi persis kegiatan dikonfirmasi admin saat reservasi.</p>"},
  {q:"Kapan sebaiknya reservasi dilakukan?", a:"Reservasi disarankan 1–2 minggu sebelum tanggal kegiatan, terutama untuk akhir pekan dan musim liburan yang slotnya paling cepat penuh."},
  {q:"Bagaimana jika cuaca berubah pada hari pelaksanaan?", a:"Bila prakiraan cuaca berubah, admin menyampaikan penyesuaian alur kegiatan dan area berkumpul pengganti sebelum hari pelaksanaan. Dengan begitu panitia dapat memberi kabar yang jelas kepada peserta sejak awal."}
];

var SHOWCASE = [{"img": (window.__BASE__||"")+"img/layanan/corporate-team-building-batu-rombongan-mengikuti-team-building-terstruktur.webp", "alt": "Corporate Team Building Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang", "cap": "<b>Outbound team building.</b> Aktivitas terstruktur bersama fasilitator dan sesi refleksi — fokus utama Paket Outbound Malang Gemilang Katun Outbound."}, {"img": (window.__BASE__||"")+"img/blog/corporate-outbound-dan-gathering-batu-rombongan-perusahaan-dan-komunitas.webp", "alt": "Corporate Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang", "cap": "<b>Fun games &amp; gathering.</b> Permainan pencair suasana untuk corporate outbound, employee dan family gathering, sekolah, dan komunitas."}, {"img": (window.__BASE__||"")+"img/blog/arung-jeram-seru-sungai-brantas-batu-malang-rombongan-rafting.webp", "alt": "Arung Jeram Seru Sungai Brantas Batu Malang — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound", "cap": "<b>Rafting Sungai Brantas.</b> Pengarungan 12 km di Kota Batu, Rp225.000/pax, bisa digabung rangkaian outbound satu hari."}, {"img": (window.__BASE__||"")+"img/layanan/paket-paintball-batu-peserta-bermain-paintball-dan-war-game.webp", "alt": "Paket Paintball Batu — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound", "cap": "<b>Paintball &amp; war game.</b> Strategi beregu di arena hutan pinus Batu — paintball mulai Rp150.000/pax, war game airsoft Rp150.000/pax (200 peluru, sudah include outbound)."}, {"img": (window.__BASE__||"")+"img/layanan/paket-camping-dan-glamping-batu-tenda-camping-dan-glamping.webp", "alt": "Paket Camping dan Glamping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound", "cap": "<b>Camping &amp; glamping.</b> Bermalam di alam Coban Rondo, Coban Putri, atau Payung Pinus, bisa dirangkai outbound rombongan."}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound-dan.webp", "alt": "Paket Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound", "cap": "<b>Outbound pantai Malang Selatan.</b> Team building dan beach games di Kondang Merak, Wedi Awu, Goa Cina, Ngliyep, dan Teluk Asmara."}, {"img": (window.__BASE__||"")+"img/layanan/sewa-jeep-dan-outbound-bromo-rombongan-gathering-dan-outbound.webp", "alt": "Sewa Jeep dan Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo", "cap": "<b>Bromo tour &amp; gathering.</b> Armada Jeep Hardtop untuk rombongan besar, bisa dirangkai outbound di Batu dan Malang."}, {"img": (window.__BASE__||"")+"img/layanan/fun-offroad-batu-malang-armada-jeep-4x4-gemilang-katun.webp", "alt": "Fun Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang", "cap": "<b>Offroad Jeep 4x4.</b> Paket mandiri yang juga bisa dijadikan paket kombo/gabungan dengan outbound — peserta duduk di belakang, driver yang bekerja."}];

var GALLERY = [{"img": (window.__BASE__||"")+"img/layanan/seru-dan-kompak-outbound-batu-rombongan-mengikuti-outbound-dan.webp", "cat": "outbound", "label": "Outbound", "cap": "Seru dan Kompak Outbound Batu", "alt": "Seru dan Kompak Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-gathering-batu-malang-rombongan-perusahaan-dan.webp", "cat": "gathering", "label": "Gathering", "cap": "Paket Outbound dan Gathering Batu Malang", "alt": "Paket Outbound dan Gathering Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/sensasi-arung-jeram-batu-rombongan-rafting-arung-jeram-sungai.webp", "cat": "rafting", "label": "Rafting", "cap": "Sensasi Arung Jeram Batu", "alt": "Sensasi Arung Jeram Batu — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paintball-batu-malang-peserta-bermain-paintball-dan-war-game.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Paintball Batu Malang", "alt": "Paintball Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/camping-dan-glamping-batu-tenda-camping-dan-glamping-rombongan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Camping dan Glamping Batu", "alt": "Camping dan Glamping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/corporate-beach-outbound-dan-gathering-pantai-malang-selatan-rombongan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Corporate Beach Outbound dan Gathering Pantai Malang Selatan", "alt": "Corporate Beach Outbound dan Gathering Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/piknik-dan-outbound-savana-bromo-rombongan-gathering-dan-outbound.webp", "cat": "bromo", "label": "Bromo", "cap": "Piknik dan Outbound Savana Bromo", "alt": "Piknik dan Outbound Savana Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/paket-fun-offroad-batu-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Paket Fun Offroad Batu", "alt": "Paket Fun Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/atv-adventure-batu-malang-peserta-mengendarai-atv-di-jalur.webp", "cat": "atv", "label": "ATV", "cap": "ATV adventure jalur tanah", "alt": "ATV Adventure Batu Malang — peserta mengendarai ATV di jalur tanah dan sungai dengan pendampingan instruktur bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/blog/gathering-dan-outbound-batu-rombongan-mengikuti-outbound-dan-fun.webp", "cat": "outbound", "label": "Outbound", "cap": "Gathering dan Outbound Batu", "alt": "Gathering dan Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/outbound-dan-team-building-batu-rombongan-perusahaan-dan-komunitas.webp", "cat": "gathering", "label": "Gathering", "cap": "Outbound dan Team Building Batu", "alt": "Outbound dan Team Building Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-rafting-lengkap-sungai-brantas-rombongan-rafting-arung-jeram.webp", "cat": "rafting", "label": "Rafting", "cap": "Paket Rafting Lengkap Sungai Brantas", "alt": "Paket Rafting Lengkap Sungai Brantas — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/gathering-paintball-batu-malang-peserta-bermain-paintball-dan-war.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Gathering Paintball Batu Malang", "alt": "Gathering Paintball Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-camping-dan-glamping-batu-tenda-camping-dan-glamping.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Paket Camping dan Glamping Batu", "alt": "Paket Camping dan Glamping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/gathering-dan-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Gathering dan Outbound Pantai Malang Selatan", "alt": "Gathering dan Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/outbound-dan-glamping-di-kaki-bromo-rombongan-gathering-dan.webp", "cat": "bromo", "label": "Bromo", "cap": "Outbound dan Glamping di Kaki Bromo", "alt": "Outbound dan Glamping di Kaki Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/wisata-adventure-offroad-batu-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Wisata Adventure Offroad Batu", "alt": "Wisata Adventure Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/blog/seru-dan-kompak-outbound-batu-dengan-permainan-bola-raksasa-2.webp", "cat": "outbound", "label": "Outbound", "cap": "Seru dan Kompak Outbound Batu dengan permainan bola raksasa", "alt": "Seru dan Kompak Outbound Batu dengan permainan bola raksasa — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-gathering-perusahaan-malang-amp-batu-rombongan-perusahaan-mengikuti.webp", "cat": "gathering", "label": "Gathering", "cap": "Paket Outbound dan Gathering Batu", "alt": "Paket Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/galeri/outbound-dan-rafting-batu-rombongan-rafting-arung-jeram-sungai.webp", "cat": "rafting", "label": "Rafting", "cap": "Outbound dan Rafting Batu", "alt": "Outbound dan Rafting Batu — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/kompetisi-paintball-batu-malang-peserta-bermain-paintball-dan-war.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Kompetisi Paintball Batu Malang", "alt": "Kompetisi Paintball Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/paket-camping-dan-glamping-batu-malang-tenda-camping-dan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Paket Camping dan Glamping Batu Malang", "alt": "Paket Camping dan Glamping Batu Malang — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/paket-outbound-adventure-malang-selatan-rombongan-mengikuti-outbound-dan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Outbound Adventure Malang Selatan", "alt": "Paket Outbound Adventure Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/petualangan-jeep-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Petualangan Jeep Bromo", "alt": "Petualangan Jeep Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/jelajah-alam-jeep-offroad-batu-armada-jeep-4x4-gemilang.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Jelajah Alam Jeep Offroad Batu", "alt": "Jelajah Alam Jeep Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-batu-malang-rombongan-mengikuti-outbound-dan-fun.webp", "cat": "outbound", "label": "Outbound", "cap": "Paket Outbound Batu Malang", "alt": "Paket Outbound Batu Malang — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/team-building-dan-gathering-batu-malang-rombongan-perusahaan-dan.webp", "cat": "gathering", "label": "Gathering", "cap": "Team Building dan Gathering Batu Malang", "alt": "Team Building dan Gathering Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/petualangan-rafting-batu-malang-rombongan-rafting-arung-jeram-sungai.webp", "cat": "rafting", "label": "Rafting", "cap": "Petualangan Rafting Batu Malang", "alt": "Petualangan Rafting Batu Malang — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-paintball-batu-malang-peserta-bermain-paintball-dan-war.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Paket Paintball Batu Malang", "alt": "Paket Paintball Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/outbound-dan-camping-batu-tenda-camping-dan-glamping-rombongan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Outbound dan Camping Batu", "alt": "Outbound dan Camping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/outbound-dan-camping-pantai-malang-selatan-rombongan-mengikuti-outbound.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Outbound dan Camping Pantai Malang Selatan", "alt": "Outbound dan Camping Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/gathering-savana-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Gathering Savana Bromo", "alt": "Gathering Savana Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/fun-offroad-adventure-batu-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Fun Offroad Adventure Batu", "alt": "Fun Offroad Adventure Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-team-building-batu-rombongan-mengikuti-outbound.webp", "cat": "outbound", "label": "Outbound", "cap": "Paket Outbound dan Team Building Batu", "alt": "Paket Outbound dan Team Building Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "cat": "gathering", "label": "Gathering", "cap": "Gathering dan Team Building Batu Malang", "alt": "Gathering dan Team Building Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/blog/arung-jeram-seru-sungai-brantas-batu-malang-rombongan-rafting.webp", "cat": "rafting", "label": "Rafting", "cap": "Arung Jeram Seru Sungai Brantas Batu Malang", "alt": "Arung Jeram Seru Sungai Brantas Batu Malang — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/war-game-malang-peserta-bermain-paintball-dan-war-game.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "War Game Malang", "alt": "War Game Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/camping-view-pegunungan-batu-tenda-camping-dan-glamping-rombongan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Camping View Pegunungan Batu", "alt": "Camping View Pegunungan Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-camping-dan-outbound-pantai-malang-selatan-rombongan-mengikuti.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Camping dan Outbound Pantai Malang Selatan", "alt": "Paket Camping dan Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Paket Outbound Bromo", "alt": "Paket Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/paket-jeep-offroad-batu-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Paket Jeep Offroad Batu", "alt": "Paket Jeep Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/corporate-team-building-batu-rombongan-mengikuti-team-building-terstruktur.webp", "cat": "outbound", "label": "Outbound", "cap": "Corporate Team Building Batu", "alt": "Corporate Team Building Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/blog/corporate-outbound-dan-gathering-batu-rombongan-perusahaan-dan-komunitas.webp", "cat": "gathering", "label": "Gathering", "cap": "Corporate Outbound dan Gathering Batu", "alt": "Corporate Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/rafting-sungai-brantas-batu-rombongan-rafting-arung-jeram-sungai.webp", "cat": "rafting", "label": "Rafting", "cap": "Rafting Sungai Brantas Batu", "alt": "Rafting Sungai Brantas Batu — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/simulasi-tempur-aman-batu-malang-peserta-bermain-paintball-dan.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Simulasi Tempur Aman Batu Malang", "alt": "Simulasi Tempur Aman Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-glamping-lengkap-batu-tenda-camping-dan-glamping-rombongan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Paket Glamping Lengkap Batu", "alt": "Paket Glamping Lengkap Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/family-gathering-dan-beach-games-pantai-malang-selatan-rombongan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Family Gathering dan Beach Games Pantai Malang Selatan", "alt": "Family Gathering dan Beach Games Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/employee-gathering-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Employee Gathering Bromo", "alt": "Employee Gathering Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/wisata-offroad-batu-malang-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Wisata Offroad Batu Malang", "alt": "Wisata Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-dan-team-building-batu-rombongan-mengikuti-team.webp", "cat": "outbound", "label": "Outbound", "cap": "Paket Outbound dan Team Building Batu", "alt": "Paket Outbound dan Team Building Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-rafting-batu-sungai-brantas-rombongan-rafting-arung-jeram.webp", "cat": "rafting", "label": "Rafting", "cap": "Paket Rafting Batu Sungai Brantas", "alt": "Paket Rafting Batu Sungai Brantas — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/war-game-malang-peserta-bermain-paintball-dan-war-game.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "War Game Malang", "alt": "War Game Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/healing-dan-camping-batu-tenda-camping-dan-glamping-rombongan.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Healing dan Camping Batu", "alt": "Healing dan Camping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-beach-outing-dan-team-building-pantai-malang-selatan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Beach Outing dan Team Building Pantai Malang Selatan", "alt": "Paket Beach Outing dan Team Building Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/outbound-dan-jeep-bromo-rombongan-gathering-dan-outbound-bersama.webp", "cat": "bromo", "label": "Bromo", "cap": "Outbound dan Jeep Bromo", "alt": "Outbound dan Jeep Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/jelajah-offroad-batu-armada-jeep-4x4-gemilang-katun-outbound.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Jelajah Offroad Batu", "alt": "Jelajah Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-rombongan-mengikuti-team-building.webp", "cat": "outbound", "label": "Outbound", "cap": "Gathering dan Team Building Batu", "alt": "Gathering dan Team Building Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang"}, {"img": (window.__BASE__||"")+"img/layanan/team-building-paintball-batu-peserta-bermain-paintball-dan-war.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Team Building Paintball Batu", "alt": "Team Building Paintball Batu — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/wisata-camping-batu-tenda-camping-dan-glamping-rombongan-di.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Wisata Camping Batu", "alt": "Wisata Camping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/corporate-beach-outbound-dan-gathering-malang-selatan-rombongan-mengikuti.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Corporate Beach Outbound dan Gathering Malang Selatan", "alt": "Corporate Beach Outbound dan Gathering Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/sewa-jeep-dan-outbound-bromo-rombongan-gathering-dan-outbound.webp", "cat": "bromo", "label": "Bromo", "cap": "Sewa Jeep dan Outbound Bromo", "alt": "Sewa Jeep dan Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/offroad-adventure-batu-armada-jeep-4x4-gemilang-katun-outbound.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Offroad Adventure Batu", "alt": "Offroad Adventure Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/outbound-dan-paintball-batu-malang-peserta-bermain-paintball-dan.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Outbound dan Paintball Batu Malang", "alt": "Outbound dan Paintball Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/glamping-dan-camping-seru-batu-tenda-camping-dan-glamping.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Glamping dan Camping Seru Batu", "alt": "Glamping dan Camping Seru Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-pantai-wedi-awu-malang-selatan-rombongan-mengikuti.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Outbound Pantai Wedi Awu Malang Selatan", "alt": "Paket Outbound Pantai Wedi Awu Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/trip-dan-outbound-bromo-rombongan-gathering-dan-outbound-bersama.webp", "cat": "bromo", "label": "Bromo", "cap": "Trip dan Outbound Bromo", "alt": "Trip dan Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/petualangan-offroad-batu-armada-jeep-4x4-gemilang-katun-outbound.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Petualangan Offroad Batu", "alt": "Petualangan Offroad Batu — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/serunya-paintball-di-arena-hutan-pinus-batu-malang-peserta.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Serunya Paintball di Arena Hutan Pinus Batu Malang", "alt": "Serunya Paintball di Arena Hutan Pinus Batu Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/sensasi-bermalam-di-alam-batu-tenda-camping-dan-glamping.webp", "cat": "camping", "label": "Camping & Glamping", "cap": "Sensasi Bermalam di Alam Batu", "alt": "Sensasi Bermalam di Alam Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/gathering-dan-outbound-pantai-kondang-merak-rombongan-mengikuti-outbound-2.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Gathering dan Outbound Pantai Kondang Merak", "alt": "Gathering dan Outbound Pantai Kondang Merak — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/vendor-outbound-malang-untuk-gathering-bromo-rombongan-gathering-dan.webp", "cat": "bromo", "label": "Bromo", "cap": "Vendor Outbound Malang untuk Gathering Bromo", "alt": "Vendor Outbound Malang untuk Gathering Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/fun-offroad-batu-malang-armada-jeep-4x4-gemilang-katun.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Fun Offroad Batu Malang", "alt": "Fun Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/layanan/paket-paintball-batu-peserta-bermain-paintball-dan-war-game.webp", "cat": "paintball", "label": "Paintball & War Game", "cap": "Paket Paintball Batu", "alt": "Paket Paintball Batu — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/paket-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound-dan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Outbound Pantai Malang Selatan", "alt": "Paket Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/employee-gathering-bromo-rombongan-gathering-dan-outbound-bersama-armada-2.webp", "cat": "bromo", "label": "Bromo", "cap": "Employee Gathering Bromo", "alt": "Employee Gathering Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/paket-fun-offroad-batu-malang-armada-jeep-4x4-gemilang.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Paket Fun Offroad Batu Malang", "alt": "Paket Fun Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"}, {"img": (window.__BASE__||"")+"img/galeri/paket-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound-dan-2.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Outbound Pantai Malang Selatan", "alt": "Paket Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/sewa-jeep-dan-outbound-bromo-untuk-rombongan-rombongan-gathering.webp", "cat": "bromo", "label": "Bromo", "cap": "Sewa Jeep dan Outbound Bromo untuk Rombongan", "alt": "Sewa Jeep dan Outbound Bromo untuk Rombongan — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/jeep-4x4-kuning-gemilang-katun-outbound-menerjang-sungai-berlumpur.webp", "cat": "offroad", "label": "Offroad Jeep 4X4", "cap": "Jeep kuning menerjang sungai berlumpur", "alt": "Jeep 4x4 kuning Gemilang Katun Outbound menerjang sungai berlumpur bersama peserta di Kota Batu"}, {"img": (window.__BASE__||"")+"img/layanan/gathering-dan-outbound-pantai-kondang-merak-rombongan-mengikuti-outbound.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Gathering dan Outbound Pantai Kondang Merak", "alt": "Gathering dan Outbound Pantai Kondang Merak — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/galeri/gathering-dan-adventure-bromo-rombongan-gathering-dan-outbound-bersama.webp", "cat": "bromo", "label": "Bromo", "cap": "Gathering dan Adventure Bromo", "alt": "Gathering dan Adventure Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/paket-outbound-pantai-wedi-awu-rombongan-mengikuti-outbound-dan.webp", "cat": "pantai", "label": "Pantai Malang Selatan", "cap": "Paket Outbound Pantai Wedi Awu", "alt": "Paket Outbound Pantai Wedi Awu — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"}, {"img": (window.__BASE__||"")+"img/layanan/eksplorasi-kawah-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Eksplorasi Kawah Bromo", "alt": "Eksplorasi Kawah Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/serunya-team-building-bromo-rombongan-gathering-dan-outbound-bersama.webp", "cat": "bromo", "label": "Bromo", "cap": "Serunya Team Building Bromo", "alt": "Serunya Team Building Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/layanan/armada-jeep-bromo-rombongan-gathering-dan-outbound-bersama-armada.webp", "cat": "bromo", "label": "Bromo", "cap": "Armada Jeep Bromo", "alt": "Armada Jeep Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"}, {"img": (window.__BASE__||"")+"img/galeri/rombongan-peserta-gemilang-katun-outbound-berfoto-bersama-hardtop-merah.webp", "cat": "bromo", "label": "Bromo", "cap": "Rombongan di lautan pasir Bromo", "alt": "Rombongan peserta Gemilang Katun Outbound berfoto bersama Hardtop merah di lautan pasir Bromo dengan latar pegunungan"}];

var POSTS = [
  {cat:"Panduan Paket", date:"24 Desember 2026", img:(window.__BASE__||"")+"img/blog/cara-memilih-paket-outbound-malang-untuk-rombongan-panduan-lengkap.webp", w:1200, h:630, alt:"Cara Memilih Paket Outbound Malang untuk Rombongan — panduan lengkap memilih program, lokasi, dan fasilitas terbaik bersama Gemilang Katun Outbound di Malang dan Batu", title:"Cara Memilih Paket Outbound Malang untuk Rombongan Perusahaan, Komunitas, dan Keluarga", sum:"Panduan lengkap memilih paket berdasarkan tujuan acara, jumlah peserta, dan kombinasi aktivitas — lengkap dengan tabel perbandingan dan FAQ."},
  {cat:"Harga & Paket", date:"18 Desember 2026", img:(window.__BASE__||"")+"img/blog/harga-paket-outbound-malang-mulai-rp85-000-pax-hemat.webp", w:1200, h:630, alt:"Harga Paket Outbound Malang mulai Rp85.000/pax — hemat, seru, dan fasilitas lengkap untuk rombongan dan perusahaan bersama Gemilang Katun Outbound", title:"Apa Saja yang Memengaruhi Harga Paket Outbound Malang untuk Rombongan?", sum:"Harga resmi mulai Rp85.000/pax, minimum 20 peserta — serta lima faktor yang memengaruhi nilai akhir untuk rombongan Anda."},
  {cat:"Outbound Perusahaan", date:"11 Desember 2026", img:(window.__BASE__||"")+"img/blog/outbound-team-building-malang-untuk-gathering-perusahaan-program-sinergi.webp", w:1200, h:630, alt:"Outbound Team Building Malang untuk Gathering Perusahaan — program sinergi, motivasi, dan kekompakan karyawan di alam terbuka bersama Gemilang Katun Outbound", title:"Outbound Team Building Malang untuk Gathering Perusahaan: Cara Menyusun Rundown-nya", sum:"Beda fun games dan team building, alur rundown satu hari, peran fasilitator, dan checklist panitia gathering perusahaan."},
  {cat:"Perbandingan Paket", date:"4 Desember 2026", img:(window.__BASE__||"")+"img/blog/outbound-malang-rafting-atau-paintball-paket-kombinasi-petualangan-seru.webp", w:1200, h:630, alt:"Outbound Malang + Rafting atau Paintball? Paket Kombinasi — petualangan seru, uji adrenalin, dan kerja sama tim dalam satu paket bersama Gemilang Katun Outbound", title:"Outbound Rafting atau Paintball Malang? Memilih Paket Kombinasi Satu Hari", sum:"Rafting 12 km vs paintball 50 peluru: bandingkan karakter, kebutuhan waktu, dan rombongan yang paling cocok untuk masing-masing."},
  {cat:"Tips Persiapan", date:"27 November 2026", img:(window.__BASE__||"")+"img/blog/persiapan-ikut-outbound-malang-pakaian-perlengkapan-tips-memilih-pakaian.webp", w:1200, h:630, alt:"Persiapan Ikut Outbound Malang: Pakaian & Perlengkapan — tips memilih pakaian, sepatu, dan barang bawaan agar peserta nyaman bersama Gemilang Katun Outbound", title:"Persiapan Ikut Outbound Malang: Pakaian, Perlengkapan, dan Hal yang Perlu Dikonfirmasi", sum:"Checklist pakaian dan perlengkapan peserta, briefing keselamatan, dokumentasi, dan hal yang wajib dikonfirmasi panitia ke admin."},
  {cat:"Panduan Wisata", date:"20 November 2026", img:(window.__BASE__||"")+"img/blog/outbound-malang-atau-bromo-sunrise-untuk-rombongan-perbandingan-kegiatan.webp", w:1200, h:630, alt:"Outbound Malang atau Bromo Sunrise untuk Rombongan? — perbandingan kegiatan, budget, dan pengalaman untuk rombongan bersama Gemilang Katun Outbound", title:"Outbound Malang atau Bromo Sunrise: Mana yang Cocok untuk Rombongan Anda?", sum:"Panorama dini hari dengan Hardtop vs outbound rombongan siang hari di Batu — bandingkan pengalaman, waktu, dan karakter perjalanannya."},
  {cat:"Panduan Wisata", date:"29 Desember 2026", img:(window.__BASE__||"")+"img/blog/desa-wisata-terbaik-di-kota-batu-untuk-rombongan-punten.webp", w:1200, h:630, alt:"Desa Wisata Terbaik di Kota Batu untuk Rombongan — Punten, Sidomulyo, Brau, Pandanrejo, dan Bumiaji untuk perusahaan, sekolah, komunitas, dan keluarga bersama Gemilang Katun Outbound", title:"Desa Wisata Terbaik di Kota Batu untuk Rombongan", sum:"Punten, Sidomulyo, Brau, Pandanrejo, dan Bumiaji — tema tiap desa, catatan ADWI yang terverifikasi, dan rombongan yang paling cocok."}
];

function pageHref(slug){ return slug.indexOf("paket-")===0 ? "paket/" + slug.replace(/^paket-/,"") + ".html" : slug + ".html"; }
function svcHTML(s, i){
  var chips = (s.locs||[]).concat(s.chips).map(function(c){ return "<li>" + c + "</li>"; }).join("");
  return '<div class="svc"><div class="num">' + ("0"+(i+1)).slice(-2) + '</div>' +
    '<div><div class="tag">' + s.tag + '</div><h3><a href="' + pageHref(s.slug) + '" data-page="' + s.slug + '" aria-label="Detail Paket: ' + s.name + '">' + s.name + '</a></h3></div>' +
    '<div class="svc-desc"><p>' + s.desc + '</p><div class="price-tag">' + s.price + ' <span>· minimum 20 peserta</span></div><ul>' + chips + '</ul></div>' +
    '<div class="svc-actions">' +
    '<a class="btn btn-primary btn-sm" href="' + pageHref(s.slug) + '" data-page="' + s.slug + '" aria-label="Detail Paket: ' + s.name + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(s.name, s.locs) + '" aria-label="Tanya paket ' + s.name + ' via WhatsApp">Tanya Paket Ini</a>' +
    '</div></div>';
}
var OFFICIAL = [{"name": "Outbound Perusahaan Malang (Corporate Outbound)", "desc": "Corporate outbound Malang & Batu dengan team building terstruktur, fasilitator, dan sesi refleksi untuk tujuan pembinaan perusahaan.", "slug": "paket-outbound-perusahaan-malang", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Employee Gathering", "desc": "Gathering karyawan yang mencairkan sekat antar-divisi lewat fun games dan aktivitas rombongan. Dapat dikombinasikan dengan Offroad Jeep 4x4, paintball, maupun rafting.", "slug": "paket-employee-gathering", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Family Gathering", "desc": "Kumpul keluarga besar ramah lintas usia dengan permainan keluarga. Dapat dikombinasikan dengan Offroad Jeep 4x4, paintball, maupun rafting sesuai kondisi peserta.", "slug": "paket-family-gathering", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Gathering Perusahaan Malang", "desc": "Gathering perusahaan yang menyeimbangkan keakraban, aktivitas rombongan, dan tujuan acara. Dapat dikombinasikan dengan Offroad Jeep 4x4, paintball, maupun rafting.", "slug": "paket-gathering-perusahaan-malang", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Sekolah dan Komunitas", "desc": "Outbound sekolah, kampus, karang taruna, alumni, dan komunitas sesuai tujuan pembinaan.", "slug": "paket-outbound-sekolah-komunitas", "locs": [], "price": "Mulai Rp85.000/pax"}, {"name": "Paintball", "desc": "Paintball beregu 50 peluru per peserta, diprioritaskan di Coban Rondo, Coban Putri, dan Payung Pinus. Coban Talun dan Coban Rais juga tersedia, dan paketnya bisa dipesan tersendiri atau dijadikan paket kombo/gabungan.", "slug": "paket-paintball-50-peluru", "locs": ["Coban Rondo", "Coban Putri", "Payung Pinus", "Coban Talun", "Coban Rais"], "price": "Mulai Rp150.000/pax"}, {"name": "War Game (Air Soft Gun)", "desc": "War game airsoft gun untuk rombongan perusahaan, komunitas, dan sekolah — 200 peluru dan sudah include outbound. Strategi beregu dengan briefing keselamatan; lokasi dikonfirmasi admin saat reservasi.", "slug": "paket-war-game-airsoft-gun", "locs": [], "price": "Rp150.000/pax"}, {"name": "Rafting", "desc": "Rafting 12 km khusus Sungai Brantas, Kota Batu. Bisa dipesan tersendiri atau dijadikan paket kombo/gabungan dengan offroad, outbound, team building, maupun gathering.", "slug": "paket-rafting-12-km", "locs": ["Sungai Brantas, Kota Batu"], "price": "Rp225.000/pax"}, {"name": "Offroad", "desc": "Offroad Jeep 4x4 dengan driver berpengalaman di tiga lokasi resmi Batu. Bisa dipesan tersendiri atau dijadikan paket kombo/gabungan dengan paintball, rafting, outbound, team building, maupun gathering.", "slug": "paket-offroad-jeep-4x4", "locs": ["Coban Talun", "Bukit Jengkoang", "Coban Rondo"], "price": "Mulai Rp200.000/pax"}, {"name": "Camping dan Glamping", "desc": "Menginap di alam pegunungan Batu dengan prioritas Coban Rondo, lalu Coban Putri, kemudian Payung Pinus sebagai mitra.", "slug": "paket-camping-glamping", "locs": ["Coban Rondo (prioritas)", "Coban Putri (shuttle)", "Payung Pinus (mitra)"], "price": "Harga hubungi admin"}, {"name": "Outbound Pantai Malang Selatan", "desc": "Permainan tim dan outbound rombongan yang bisa dipesan tersendiri di lima pantai pesisir selatan Malang.", "slug": "paket-outbound-pantai-malang-selatan", "locs": ["Kondangmerak", "Wedi Awu", "Goa Cina", "Ngliyep", "Teluk Asmara"], "price": "Mulai Rp115.000/pax"}];

var PKG_NAME = {"paket-outbound-perusahaan-malang": "Paket Outbound Perusahaan Malang & Batu", "paket-gathering-perusahaan-malang": "Paket Gathering Perusahaan Malang & Batu", "paket-outbound-team-building": "Paket Outbound Team Building Malang & Batu", "paket-employee-gathering": "Employee Gathering Malang", "paket-family-gathering": "Family Gathering Malang", "paket-outbound-gathering-menginap-2d1n": "Paket Outbound Gathering Menginap 2D1N", "paket-outbound-sekolah-komunitas": "Outbound Sekolah dan Komunitas", "paket-paintball-50-peluru": "Paintball 50 Peluru", "paket-war-game-airsoft-gun": "War Game (Air Soft Gun)", "paket-rafting-12-km": "Rafting Sungai Brantas 12 km", "paket-offroad-jeep-4x4": "Offroad Jeep 4x4", "paket-camping-glamping": "Camping dan Glamping Batu Malang", "paket-outbound-pantai-malang-selatan": "Outbound Pantai Malang Selatan", "paket-outbound-fun-games": "Outbound Fun Games", "paket-outbound-lengkap": "Outbound Lengkap", "paket-atv-adventure": "ATV Adventure", "paket-bromo-sunrise": "Paket Wisata Bromo (Sunrise Hardtop)", "paket-custom-sekolah-kampus-eo": "Paket Custom Sekolah / Kampus / EO", "paket-outbound-mojokerto": "Paket Outbound Mojokerto"};
function officialHTML(o, i){
  var locs = o.locs.length ? '<ul class="loc-chips">' + o.locs.map(function(c){ return "<li>" + c + "</li>"; }).join("") + "</ul>" : "";
  return '<div class="official-card"><div class="num">' + ("0"+(i+1)).slice(-2) + '</div>' +
    '<h3><a href="' + pageHref(o.slug) + '" data-page="' + o.slug + '" aria-label="Detail Paket: ' + (PKG_NAME[o.slug] || o.name) + '">' + o.name + '</a></h3><p>' + o.desc + '</p>' + locs + '<div class="price-tag">' + o.price + ' <span>· minimum 20 peserta</span></div>' +
    '<div class="lp-card-actions"><a class="btn btn-primary btn-sm" href="' + pageHref(o.slug) + '" data-page="' + o.slug + '" aria-label="Detail Paket: ' + (PKG_NAME[o.slug] || o.name) + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(o.name, o.locs) + '" aria-label="Tanya paket ' + o.name + ' via WhatsApp">Tanya Paket Ini</a></div></div>';
}
function ensureLayanan(){
  ["layananOfficial"].forEach(function(id){
    var el=document.getElementById(id); if(el && !el.children.length) el.innerHTML = OFFICIAL.map(officialHTML).join("");
  });
  }
function pkgCardHTML(s){
  var locs = (s.locs||[]).length ? '<ul class="loc-chips">' + s.locs.map(function(c){ return "<li>" + c + "</li>"; }).join("") + "</ul>" : "";
  return '<div class="card"><img src="' + s.img + '" alt="' + s.alt + '" width="1080" height="720" loading="lazy" decoding="async" />' +
    '<div class="card-body"><span class="meta"><span class="cat">' + s.tag + '</span></span>' +
    '<h3><a href="' + pageHref(s.slug) + '" data-page="' + s.slug + '" aria-label="Detail Paket: ' + s.name + '">' + s.name + '</a></h3><p>' + s.desc + '</p>' + locs + '<div class="price-tag">' + s.price + ' <span>· minimum 20 peserta</span></div>' +
    '<div class="lp-card-actions"><a class="btn btn-primary btn-sm" href="' + pageHref(s.slug) + '" data-page="' + s.slug + '" aria-label="Detail Paket: ' + s.name + '">Detail Paket</a>' +
    '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + waPaket(s.name, s.locs) + '" aria-label="Tanya paket ' + s.name + ' via WhatsApp">Tanya Paket Ini</a></div></div></div>';
}
var allSvcEl=document.getElementById("allSvc"); if(allSvcEl && !allSvcEl.children.length) allSvcEl.innerHTML = SERVICES.map(svcHTML).join("");

var homeFaqEl=document.getElementById("homeFaq"); if(homeFaqEl && !homeFaqEl.children.length) homeFaqEl.innerHTML = FAQS.map(function(f){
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
  document.querySelectorAll("[data-show]").forEach(function(t, j){ t.classList.toggle("active", j === showIdx); t.setAttribute("aria-selected", j === showIdx ? "true" : "false"); });
}
document.querySelectorAll("[data-show]").forEach(function(t){
  t.addEventListener("click", function(){ setShow(parseInt(t.getAttribute("data-show"), 10)); });
});
(document.getElementById("showPrev") || {addEventListener:function(){}}).addEventListener("click", function(){ setShow(showIdx - 1); });
(document.getElementById("showNext") || {addEventListener:function(){}}).addEventListener("click", function(){ setShow(showIdx + 1); });

/* gallery */
var galGrid = document.getElementById("galGrid");
function renderGal(filter){
  galGrid.innerHTML = GALLERY.filter(function(g){ return filter === "semua" || g.cat === filter; }).map(function(g){
    return '<button class="gal-item" data-full="' + g.img + '" data-cap="' + g.cap + '" data-alt="' + g.alt + '" aria-label="Perbesar foto: ' + g.cap + '"><img src="' + g.img + '" alt="' + g.alt + '" width="1080" height="720" loading="lazy" decoding="async" /><span class="gal-cap"><span>' + g.label + '</span>' + g.cap + '</span></button>';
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
function ensureGaleri(){ if(galGrid && !galGrid.children.length) renderGal("semua"); }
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
var POST_HREF = ["artikel/cara-memilih-paket-outbound-malang.html","artikel/faktor-harga-paket-outbound-malang.html","artikel/outbound-team-building-malang-gathering-perusahaan.html","artikel/outbound-rafting-atau-paintball-malang.html","artikel/persiapan-ikut-outbound-malang.html","artikel/outbound-malang-atau-bromo-sunrise.html","artikel/desa-wisata-terbaik-kota-batu.html"];
function cardHTML(p, i){
  return '<a class="card" href="' + POST_HREF[i] + '" data-open-article="' + i + '" aria-label="Baca artikel: ' + p.title + '"><img src="' + p.img + '" alt="' + p.alt + '" width="' + (p.w || 1080) + '" height="' + (p.h || 720) + '" loading="lazy" decoding="async" />' +
    '<span class="card-body"><span class="meta"><span class="cat">' + p.cat + '</span><span>' + p.date + '</span></span>' +
    '<h3>' + p.title + '</h3><p>' + p.sum + '</p><span class="more">Baca Selengkapnya →</span></span></a>';
}
function ensureBlog(){ var blogGridEl=document.getElementById("blogGrid"); if(blogGridEl && !blogGridEl.children.length) blogGridEl.innerHTML = POSTS.map(cardHTML).join(""); }
/* pencarian Blog: saring kartu artikel berdasarkan judul */
(function(){
  var form=document.getElementById("blogSearch");
  var input=document.getElementById("blogSearchInput");
  var reset=document.getElementById("blogSearchReset");
  var status=document.getElementById("blogSearchStatus");
  var empty=document.getElementById("blogEmpty");
  var emptyText=document.getElementById("blogEmptyText");
  var emptyReset=document.getElementById("blogEmptyReset");
  var grid=document.getElementById("blogGrid");
  if(!form||!input||!grid) return;
  function norm(t){
    return (t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function applySearch(){ ensureBlog();
    var q=input.value.trim();
    var words=norm(q).split(" ").filter(Boolean);
    var cards=grid.querySelectorAll(".card");
    var shown=0;
    cards.forEach(function(card){
      var titleEl=card.querySelector("h3");
      var title=norm(titleEl?titleEl.textContent:card.getAttribute("aria-label"));
      var match=words.every(function(w){ return title.indexOf(w)>-1; });
      card.hidden=!match;
      if(match) shown++;
    });
    if(reset) reset.hidden=!q;
    if(empty) empty.hidden=shown>0;
    grid.hidden=shown===0;
    if(!status) return;
    if(!q){
      status.textContent="";
    }else if(shown>0){
      status.textContent="Ditemukan "+shown+" artikel dengan judul mengandung \u201C"+q+"\u201D.";
    }else{
      status.textContent="Tidak ada artikel dengan judul mengandung \u201C"+q+"\u201D.";
      if(emptyText) emptyText.textContent="Tidak ada judul artikel yang cocok dengan \u201C"+q+"\u201D. Coba kata kunci lain, misalnya harga, rafting, paintball, atau persiapan.";
    }
  }
  function clearSearch(){
    input.value="";
    applySearch();
    input.focus();
  }
  input.addEventListener("input",applySearch);
  input.addEventListener("search",applySearch);
  form.addEventListener("submit",function(e){ e.preventDefault(); applySearch(); });
  if(reset) reset.addEventListener("click",clearSearch);
  if(emptyReset) emptyReset.addEventListener("click",clearSearch);
})();
function renderRelatedGrid(grid){
  if(!grid || grid.children.length) return;
  var cur = parseInt(grid.getAttribute("data-current"), 10);
  var picks = [1,2,3].map(function(k){ return (cur + k) % POSTS.length; });
  grid.innerHTML = picks.map(function(i){ return cardHTML(POSTS[i], i); }).join("");
}
function ensureRelated(scope){ (scope || document).querySelectorAll(".related-grid").forEach(renderRelatedGrid); }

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
  beranda:{t:"Paket Outbound Malang Batu | Gemilang Katun", d:"Paket Outbound Malang Batu adalah layanan outbound rombongan dari Gemilang Katun, bagian dari Katun Outbound Adventure, untuk perusahaan, sekolah, komunitas, dan keluarga di Batu, Malang, Pantai Malang Selatan, dan Bromo. Harga mulai Rp85.000/pax untuk minimum 20 peserta. WA 0822-1122-1909 (Alinda)."},
  tentang:{t:"Tentang Gemilang Katun Outbound — Provider Paket Outbound Malang", d:"Profil Gemilang Katun, bagian dari Katun Outbound Adventure, provider Paket Outbound Malang Batu: 11 layanan resmi, 19 pilihan paket, 180+ event sukses, dan FAQ. Reservasi WA 0822-1122-1909 (Alinda)."},
  layanan:{t:"Paket Outbound Malang Mulai Rp85.000/pax — Gemilang Katun Outbound", d:"Harga Paket Outbound Malang mulai Rp85.000/pax untuk minimum 20 peserta. Nilai akhir disesuaikan dengan pilihan aktivitas dan fasilitas, dan opsinya dapat disusun mengikuti anggaran rombongan Anda. Tabel harga resmi, simulasi 20/50/100 peserta, 11 layanan resmi."},
  galeri:{t:"Galeri Paket Outbound Malang & Batu — Gemilang Katun Outbound", d:"Galeri Paket Outbound Malang bersama Gemilang Katun Outbound: outbound, gathering, rafting Sungai Brantas, paintball, camping dan glamping, pantai Malang Selatan, Bromo, offroad, dan ATV di Batu dan Malang."},
  blog:{t:"Blog Paket Outbound Malang — Panduan untuk Perusahaan, Sekolah, Komunitas, dan Keluarga", d:"Panduan Paket Outbound Malang untuk perusahaan, sekolah, komunitas, dan keluarga: memilih paket, harga resmi, rundown gathering, dan persiapan peserta maupun panitia dari Tim Gemilang Katun Outbound."},
  artikel:{t:"Cara Memilih Paket Outbound Malang untuk Rombongan", d:"Panduan memilih Paket Outbound Malang untuk perusahaan, komunitas, dan keluarga: perbandingan paket, rekomendasi, minimum 20 peserta, harga mulai Rp85.000/pax, FAQ."},
  "artikel-2":{t:"Faktor Harga Paket Outbound Malang — Mulai Rp85.000/pax", d:"Faktor harga Paket Outbound Malang: outbound mulai Rp85.000/pax, outbound pantai Rp115.000, war game Rp150.000 (200 peluru, include outbound), paintball Rp150.000, offroad Rp200.000, rafting Rp225.000, gathering menginap 2D1N Rp325.000, Paket Wisata Bromo Rp350.000 per pax. Minimum 20 peserta."},
  "artikel-3":{t:"Outbound Team Building Malang untuk Gathering Perusahaan: Cara Menyusun Rundown", d:"Outbound team building Malang untuk gathering perusahaan: cara menyusun rundown, beda fun games dan team building, alur acara, fasilitator, dan checklist panitia."},
  "artikel-4":{t:"Outbound Rafting atau Paintball Malang: Paket Kombinasi Satu Hari", d:"Outbound rafting atau paintball Malang: perbandingan paket kombinasi rafting 12 km vs paintball 50 peluru, karakter, durasi, dan rombongan yang paling cocok."},
  "artikel-5":{t:"Persiapan Ikut Outbound Malang: Pakaian & Perlengkapan", d:"Checklist persiapan peserta dan panitia Paket Outbound Malang: pakaian siap kotor, pakaian ganti, briefing keselamatan, dan konfirmasi ke admin."},
  "artikel-6":{t:"Outbound Malang atau Bromo Sunrise untuk Rombongan?", d:"Perbandingan Paket Outbound Malang di Batu dan Bromo sunrise dengan Hardtop untuk rombongan: pengalaman, waktu, dan cara menggabungkannya."},
  "artikel-7":{t:"Desa Wisata Terbaik di Kota Batu untuk Rombongan — Gemilang Katun Outbound", d:"Lima desa wisata Kota Batu untuk rombongan: Punten, Sidomulyo, Brau Gunungsari, Pandanrejo, dan Agro Bumiaji, dengan catatan ADWI dan Jadesta Kemenpar RI."},
  "artikel-8":{t:"Outbound Coban Talun, Rondo, Rais, Putri | Paket Outbound Malang", d:"Bandingkan outbound Coban Talun, Coban Rondo, Coban Rais, dan Coban Putri untuk rombongan. Mulai Rp85.000/pax, minimum 20 peserta. Tanya Alinda via WhatsApp."},
  "artikel-9":{t:"Paintball vs War Game Airsoft Malang | Rp150.000/pax", d:"Paintball mulai Rp150.000/pax dan war game airsoft Rp150.000/pax termasuk 200 peluru serta outbound. Bandingkan pengalaman rombongan Anda. Tanya Alinda."},
  "artikel-10":{t:"Checklist RAB Gathering Perusahaan Malang | Simulasi 20–100 Peserta", d:"Contoh RAB gathering perusahaan mulai Rp85.000/pax, minimum 20 peserta, dengan simulasi 20, 50, dan 100 peserta untuk panitia. Susun anggaran dengan jelas."},
  "artikel-11":{t:"Rundown Outbound Satu Hari di Malang | Contoh untuk Rombongan", d:"Contoh rundown outbound satu hari di Malang untuk minimum 20 peserta, mulai Rp85.000/pax. Lihat alur kegiatan dan sesuaikan dengan tujuan rombongan."},
  "artikel-12":{t:"Rafting Sungai Brantas Batu 12 Km | Rp225.000/pax", d:"Rafting Sungai Brantas Kota Batu rute 12 km, Rp225.000/pax, minimum 20 peserta. Pelajari keamanan, persiapan, dan kombinasi outbound. Tanya jadwal via WhatsApp."},
  "artikel-13":{t:"Offroad Batu Malang | Coban Talun, Jengkoang, Coban Rondo", d:"Offroad Jeep 4x4 Batu mulai Rp200.000/pax, minimum 20 peserta, rute Coban Talun, Bukit Jengkoang, dan Coban Rondo. Pilih rute rombongan Anda."},
  "artikel-14":{t:"Outbound Pantai Malang Selatan | Mulai Rp115.000/pax", d:"Outbound pantai Malang Selatan mulai Rp115.000/pax dan dapat mencapai Rp175.000/pax. Prioritas Kondang Merak dan Wedi Awu untuk rombongan."},
  "artikel-15":{t:"Employee Gathering vs Family Gathering Malang | Panduan Memilih", d:"Employee gathering atau family gathering di Malang mulai Rp85.000/pax, minimum 20 peserta. Bandingkan tujuan, peserta, dan format kegiatannya."},
  "artikel-16":{t:"Cara Memilih Vendor Outbound Malang | Checklist Perusahaan", d:"Checklist memilih vendor outbound Malang untuk perusahaan, minimum 20 peserta, harga mulai Rp85.000/pax, dan harga akhir jelas pada invoice."},
  "artikel-17":{t:"Outbound Sekolah dan Komunitas di Batu | Mulai Rp85.000/pax", d:"Outbound sekolah dan komunitas di Batu mulai Rp85.000/pax, minimum 20 peserta. Gabungkan edukasi, fun games, dan kunjungan desa wisata. Konsultasi via WhatsApp."},
  "artikel-18":{t:"Gathering Menginap 2D1N Malang | Mulai Rp325.000/pax", d:"Gathering menginap 2 hari 1 malam di Malang mulai Rp325.000/pax, minimum 20 peserta. Pelajari kegiatan, fasilitas, dan cara menyusun anggaran."},
  "artikel-19":{t:"Camping Glamping Batu | Coban Rondo, Putri, Payung Pinus", d:"Camping dan glamping di Batu pilihan Coban Rondo, Coban Putri, dan Payung Pinus untuk rombongan minimum 20 peserta. Harga tanya admin. Konsultasi via WhatsApp."},
  "artikel-20":{t:"Manfaat Outbound untuk Karyawan | Panduan HRD Malang", d:"Manfaat outbound untuk karyawan mulai Rp85.000/pax, minimum 20 peserta. Pelajari tujuan team building dan cara sederhana mengukur hasilnya. Tanya Alinda."},
  "artikel-21":{t:"Outbound Mojokerto Trawas Pacet | Mulai Rp85.000/pax", d:"Outbound Mojokerto di Trawas dan Pacet mulai Rp85.000/pax, minimum 20 peserta, opsi tambahan untuk perusahaan Surabaya, Gresik, dan Sidoarjo."},
  "artikel-22":{t:"Perbedaan Outbound, Gathering, dan Team Building", d:"Outbound, gathering, dan team building sering dianggap sama. Kenali beda tujuan, isi kegiatan, dan format yang paling cocok untuk perusahaan atau komunitas Anda."},
  "artikel-23":{t:"Lokasi Outbound Batu Malang untuk 100 Peserta+", d:"Rombongan besar butuh area luas, akses bus, dan fasilitas memadai. Ini pertimbangan memilih lokasi outbound di Batu dan Malang untuk 100 peserta atau lebih."},
  "artikel-24":{t:"Ide Fun Games dan Ice Breaking Gathering Perusahaan", d:"Fun games dan ice breaking yang tepat membuat gathering perusahaan lebih hidup sejak awal. Ini ide permainan kelompok yang seru dan mudah diikuti peserta."},
  "paket-outbound-team-building":{t:"Paket Outbound Team Building Malang & Batu — Mulai Rp85.000/pax", d:"Paket Outbound Team Building Malang & Batu oleh Gemilang Katun Outbound: team building terstruktur untuk perusahaan, organisasi, dan komunitas dengan fasilitator dan sesi refleksi. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-perusahaan-malang":{t:"Paket Outbound Perusahaan Malang & Batu — Corporate Outbound Mulai Rp85.000/pax", d:"Paket Outbound Perusahaan Malang & Batu (corporate outbound) oleh Gemilang Katun Outbound: team building terstruktur, fasilitator, kelompok lintas divisi, dan sesi refleksi. Mulai Rp85.000/pax, minimum 20 peserta. WA 0822-1122-1909 (Alinda)."},
  "paket-gathering-perusahaan-malang":{t:"Paket Gathering Perusahaan Malang & Batu — Mulai Rp85.000/pax", d:"Paket Gathering Perusahaan Malang & Batu oleh Gemilang Katun Outbound: fun games, team building, dan agenda resmi perusahaan dalam satu rundown. Mulai Rp85.000/pax, minimum 20 peserta. WA 0822-1122-1909 (Alinda)."},
  "paket-outbound-fun-games":{t:"Paket Outbound Fun Games Malang untuk Gathering", d:"Paket Outbound Malang fun games untuk gathering perusahaan, reuni, dan komunitas: fasilitator, briefing keselamatan, opsi offroad. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-lengkap":{t:"Paket Outbound Lengkap Malang untuk Rombongan Besar", d:"Paket Outbound Malang lengkap satu hari: fun games, team building, aktivitas luar ruang, opsi offroad Jeep 4x4. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-offroad-jeep-4x4":{t:"Offroad Jeep 4x4 Malang & Batu — Coban Talun, Bukit Jengkoang, Coban Rondo", d:"Offroad Jeep 4x4 Malang & Batu di Coban Talun, Bukit Jengkoang, atau Coban Rondo bersama Gemilang Katun Outbound. Driver berpengalaman, mulai Rp200.000/pax, minimum 20 peserta."},
  "paket-rafting-12-km":{t:"Rafting 12 km Sungai Brantas Kota Batu — Paket Outbound Malang", d:"Rafting 12 km Sungai Brantas Kota Batu bersama Gemilang Katun Outbound, bisa digabung outbound atau offroad. Rp225.000/pax, minimum 20 peserta."},
  "paket-paintball-50-peluru":{t:"Paket Paintball 50 Peluru Malang & Batu — Coban Rondo, Coban Putri, Payung Pinus", d:"Paket Paintball 50 Peluru Malang & Batu beregu, diprioritaskan di Coban Rondo, Coban Putri, dan Payung Pinus; Coban Talun dan Coban Rais juga tersedia. Mulai Rp150.000/pax, minimum 20 peserta."},
  "paket-atv-adventure":{t:"Paket ATV Adventure Malang & Batu untuk Rombongan", d:"Paket Outbound Malang dengan ATV adventure: mengemudi sendiri di jalur khusus didampingi instruktur. Harga hubungi admin, minimum 20 peserta."},
  "paket-bromo-sunrise":{t:"Paket Bromo Sunrise Malang & Batu — Wisata Bromo Hardtop Mulai Rp350.000/pax", d:"Paket Bromo Sunrise Malang & Batu mulai Rp350.000/pax minimum 20 peserta, berangkat dini hari dengan Hardtop. Tersedia juga Paket Outbound Gathering dan Team Building di Bromo, harga via Admin."},
  "paket-custom-sekolah-kampus-eo":{t:"Paket Custom Sekolah, Kampus & EO Malang & Batu — Outbound Custom", d:"Paket Custom Sekolah, Kampus & EO Malang & Batu oleh Gemilang Katun Outbound, disusun sesuai jumlah peserta dan agenda. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-employee-gathering":{t:"Employee Gathering Malang untuk Karyawan", d:"Paket Outbound Malang employee gathering: fun games, team building ringan, opsi offroad, paintball, rafting Brantas. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-family-gathering":{t:"Family Gathering Malang untuk Keluarga Besar", d:"Paket Outbound Malang family gathering ramah lintas usia: permainan keluarga, opsi offroad, camping, pantai selatan. Mulai Rp85.000/pax, minimum 20 peserta."},
  "paket-outbound-gathering-menginap-2d1n":{t:"Paket Outbound Gathering Menginap 2D1N Malang & Batu", d:"Paket Outbound Gathering Menginap 2D1N (2 hari 1 malam) di Malang dan Batu untuk rombongan. Mulai Rp325.000/pax, minimum 20 peserta; penginapan dan fasilitas disesuaikan kebutuhan serta anggaran."},
  "paket-outbound-sekolah-komunitas":{t:"Outbound Sekolah dan Komunitas Malang", d:"Paket Outbound Malang untuk sekolah, kampus, karang taruna, alumni, dan komunitas. Mulai Rp85.000/pax, minimum 20 peserta. WA 0822-1122-1909 (Alinda)."},
  "paket-camping-glamping":{t:"Camping dan Glamping Batu Malang: Coban Rondo, Coban Putri, Payung Pinus", d:"Paket Outbound Malang camping dan glamping dengan prioritas Coban Rondo, lalu Coban Putri, kemudian Payung Pinus sebagai mitra. Harga hubungi admin, minimum 20 peserta."},
  "paket-outbound-pantai-malang-selatan":{t:"Outbound Pantai Malang Selatan: Kondangmerak–Teluk Asmara", d:"Paket Outbound Malang di pantai Malang Selatan: Kondangmerak, Wedi Awu, Goa Cina, Ngliyep, Teluk Asmara. Mulai Rp115.000/pax, minimum 20 peserta."},
  "paket-war-game-airsoft-gun":{t:"War Game Airsoft Gun Malang — Rp150.000/pax, 200 Peluru + Outbound", d:"War Game Airsoft Gun Malang dari Gemilang Katun Outbound: Rp150.000/pax, 200 peluru, sudah include outbound, briefing keselamatan, minimum 20 peserta."},
  "paket-outbound-mojokerto":{t:"Paket Outbound Mojokerto di Trawas dan Pacet — Gemilang Katun Outbound", d:"Paket Outbound Mojokerto di Trawas dan Pacet untuk rombongan perusahaan dari Surabaya, Gresik, dan Sidoarjo. Team building, fun games, dan gathering di kawasan pegunungan Mojokerto. Mulai Rp85.000/pax, minimum 20 peserta."},
  kontak:{t:"Kontak & Reservasi Paket Outbound Malang — Gemilang Katun", d:"Paket Outbound Malang Batu adalah layanan outbound rombongan dari Gemilang Katun, bagian dari Katun Outbound Adventure, untuk perusahaan, sekolah, komunitas, dan keluarga di Batu, Malang, Pantai Malang Selatan, dan Bromo. Booking via WA 0822-1122-1909 (Alinda), minimum 20 peserta."}
};
var PAGES = Object.keys(META);
var currentPage = "beranda";
var decorDone = {};
function showPage(name, opts){
  if(PAGES.indexOf(name) === -1) name = "beranda";
  currentPage = name;
  document.documentElement.setAttribute("data-page", name);
  PAGES.forEach(function(p){
    var el = document.getElementById("page-" + p);
    if(el) el.classList.toggle("active", p === name);
  });
  var navName = name.indexOf("artikel") === 0 ? "blog" : (name.indexOf("paket-") === 0 ? "layanan" : name);
  var heroImg = document.querySelector("#page-" + name + " .lp-hero-photo img, #page-" + name + " .hero-photo img, #page-" + name + " .art-hero img");
  if(heroImg){ heroImg.setAttribute("fetchpriority", "high"); heroImg.removeAttribute("loading"); }
  if(name === "blog") ensureBlog();
  else if(name === "galeri") ensureGaleri();
  else if(name === "layanan") ensureLayanan();
  else if(name.indexOf("artikel") === 0) ensureRelated(document.getElementById("page-" + name));
  if(typeof initDecorFor === "function") initDecorFor(name);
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
    "artikel-6":"https://paketoutboundmalang.biz.id/artikel/outbound-malang-atau-bromo-sunrise",
    "artikel-7":"https://paketoutboundmalang.biz.id/artikel/desa-wisata-terbaik-kota-batu",
    "artikel-8":"https://paketoutboundmalang.biz.id/artikel/outbound-coban-talun-rondo-rais-putri",
    "artikel-9":"https://paketoutboundmalang.biz.id/artikel/paintball-atau-war-game-airsoft-malang",
    "artikel-10":"https://paketoutboundmalang.biz.id/artikel/checklist-rab-gathering-perusahaan-malang",
    "artikel-11":"https://paketoutboundmalang.biz.id/artikel/rundown-outbound-satu-hari-malang",
    "artikel-12":"https://paketoutboundmalang.biz.id/artikel/rafting-sungai-brantas-batu",
    "artikel-13":"https://paketoutboundmalang.biz.id/artikel/offroad-batu-coban-talun-bukit-jengkoang-coban-rondo",
    "artikel-14":"https://paketoutboundmalang.biz.id/artikel/outbound-pantai-malang-selatan-panduan",
    "artikel-15":"https://paketoutboundmalang.biz.id/artikel/employee-gathering-atau-family-gathering",
    "artikel-16":"https://paketoutboundmalang.biz.id/artikel/cara-memilih-vendor-outbound-malang",
    "artikel-17":"https://paketoutboundmalang.biz.id/artikel/outbound-sekolah-komunitas-batu",
    "artikel-18":"https://paketoutboundmalang.biz.id/artikel/gathering-menginap-2-hari-1-malam-malang",
    "artikel-19":"https://paketoutboundmalang.biz.id/artikel/camping-glamping-batu-coban-rondo-putri-payung-pinus",
    "artikel-20":"https://paketoutboundmalang.biz.id/artikel/manfaat-outbound-untuk-karyawan",
    "artikel-21":"https://paketoutboundmalang.biz.id/artikel/outbound-mojokerto-trawas-pacet-perusahaan",
    "artikel-22":"https://paketoutboundmalang.biz.id/artikel/perbedaan-outbound-gathering-team-building",
    "artikel-23":"https://paketoutboundmalang.biz.id/artikel/lokasi-outbound-batu-malang-100-peserta",
    "artikel-24":"https://paketoutboundmalang.biz.id/artikel/ide-fun-games-ice-breaking-gathering-perusahaan"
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
  var OGIMG = {"beranda": [(window.__BASE__||"")+"img/blog/seru-dan-kompak-outbound-batu-dengan-permainan-bola-raksasa-2.webp", "Seru dan Kompak Outbound Batu dengan permainan bola raksasa — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "tentang": [(window.__BASE__||"")+"img/blog/corporate-outbound-dan-gathering-batu-rombongan-perusahaan-dan-komunitas.webp", "Corporate Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"], "layanan": [(window.__BASE__||"")+"img/layanan/paket-outbound-batu-malang-rombongan-mengikuti-outbound-dan-fun.webp", "Paket Outbound Batu Malang — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "galeri": [(window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "Gathering dan Team Building Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"], "blog": [(window.__BASE__||"")+"img/layanan/seru-dan-kompak-outbound-batu-rombongan-mengikuti-outbound-dan.webp", "Seru dan Kompak Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "kontak": [(window.__BASE__||"")+"img/umum/logo-gemilang-katun-outbound-10.webp", "Logo Gemilang Katun Outbound — Vendor Outbound Batu Malang, provider Paket Outbound Malang"], "artikel": [(window.__BASE__||"")+"img/blog/cara-memilih-paket-outbound-malang-untuk-rombongan-panduan-lengkap.webp", "Cara Memilih Paket Outbound Malang untuk Rombongan — panduan lengkap memilih program, lokasi, dan fasilitas terbaik bersama Gemilang Katun Outbound di Malang dan Batu", [1200, 630]], "artikel-2": [(window.__BASE__||"")+"img/blog/harga-paket-outbound-malang-mulai-rp85-000-pax-hemat.webp", "Harga Paket Outbound Malang mulai Rp85.000/pax — hemat, seru, dan fasilitas lengkap untuk rombongan dan perusahaan bersama Gemilang Katun Outbound", [1200, 630]], "artikel-3": [(window.__BASE__||"")+"img/blog/outbound-team-building-malang-untuk-gathering-perusahaan-program-sinergi.webp", "Outbound Team Building Malang untuk Gathering Perusahaan — program sinergi, motivasi, dan kekompakan karyawan di alam terbuka bersama Gemilang Katun Outbound", [1200, 630]], "artikel-4": [(window.__BASE__||"")+"img/blog/outbound-malang-rafting-atau-paintball-paket-kombinasi-petualangan-seru.webp", "Outbound Malang + Rafting atau Paintball? Paket Kombinasi — petualangan seru, uji adrenalin, dan kerja sama tim dalam satu paket bersama Gemilang Katun Outbound", [1200, 630]], "artikel-5": [(window.__BASE__||"")+"img/blog/persiapan-ikut-outbound-malang-pakaian-perlengkapan-tips-memilih-pakaian.webp", "Persiapan Ikut Outbound Malang: Pakaian & Perlengkapan — tips memilih pakaian, sepatu, dan barang bawaan agar peserta nyaman bersama Gemilang Katun Outbound", [1200, 630]], "artikel-6": [(window.__BASE__||"")+"img/blog/outbound-malang-atau-bromo-sunrise-untuk-rombongan-perbandingan-kegiatan.webp", "Outbound Malang atau Bromo Sunrise untuk Rombongan? — perbandingan kegiatan, budget, dan pengalaman untuk rombongan bersama Gemilang Katun Outbound", [1200, 630]], "artikel-7": [(window.__BASE__||"")+"img/blog/desa-wisata-terbaik-di-kota-batu-untuk-rombongan-punten.webp", "Desa Wisata Terbaik di Kota Batu untuk Rombongan — Punten, Sidomulyo, Brau, Pandanrejo, dan Bumiaji untuk perusahaan, sekolah, komunitas, dan keluarga bersama Gemilang Katun Outbound", [1200, 630]], "paket-outbound-team-building": [(window.__BASE__||"")+"img/layanan/corporate-team-building-batu-rombongan-mengikuti-team-building-terstruktur.webp", "Paket Outbound Team Building Malang & Batu — rombongan mengikuti team building terstruktur bersama Gemilang Katun Outbound di Batu Malang"], "paket-employee-gathering": [(window.__BASE__||"")+"img/blog/corporate-outbound-dan-gathering-batu-rombongan-perusahaan-dan-komunitas.webp", "Corporate Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"], "paket-family-gathering": [(window.__BASE__||"")+"img/layanan/paket-gathering-perusahaan-malang-amp-batu-rombongan-perusahaan-mengikuti.webp", "Paket Outbound dan Gathering Batu — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"], "paket-outbound-gathering-menginap-2d1n": [(window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "Paket Outbound Gathering Menginap 2D1N — rombongan mengikuti gathering dan team building bersama Gemilang Katun Outbound di Batu Malang"], "paket-outbound-sekolah-komunitas": [(window.__BASE__||"")+"img/layanan/paket-outbound-dan-team-building-batu-rombongan-mengikuti-outbound.webp", "Paket Outbound dan Team Building Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "paket-paintball-50-peluru": [(window.__BASE__||"")+"img/layanan/paket-paintball-batu-peserta-bermain-paintball-dan-war-game.webp", "Paket Paintball Batu — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"], "paket-war-game-airsoft-gun": [(window.__BASE__||"")+"img/layanan/war-game-malang-peserta-bermain-paintball-dan-war-game.webp", "War Game Malang — peserta bermain paintball dan war game beregu di arena hutan pinus Batu Malang bersama Gemilang Katun Outbound"], "paket-rafting-12-km": [(window.__BASE__||"")+"img/blog/arung-jeram-seru-sungai-brantas-batu-malang-rombongan-rafting.webp", "Arung Jeram Seru Sungai Brantas Batu Malang — rombongan rafting arung jeram Sungai Brantas Kota Batu bersama pemandu Gemilang Katun Outbound"], "paket-offroad-jeep-4x4": [(window.__BASE__||"")+"img/layanan/fun-offroad-batu-malang-armada-jeep-4x4-gemilang-katun.webp", "Fun Offroad Batu Malang — armada Jeep 4x4 Gemilang Katun Outbound menjelajah jalur offroad Coban Talun, Coban Rondo, dan Bukit Jengkoang"], "paket-camping-glamping": [(window.__BASE__||"")+"img/layanan/paket-camping-dan-glamping-batu-tenda-camping-dan-glamping.webp", "Paket Camping dan Glamping Batu — tenda camping dan glamping rombongan di Coban Rondo, Coban Putri, dan Payung Pinus bersama Gemilang Katun Outbound"], "paket-outbound-pantai-malang-selatan": [(window.__BASE__||"")+"img/layanan/paket-outbound-pantai-malang-selatan-rombongan-mengikuti-outbound-dan.webp", "Paket Outbound Pantai Malang Selatan — rombongan mengikuti outbound dan gathering di Pantai Kondang Merak dan Wedi Awu, Malang Selatan, bersama Gemilang Katun Outbound"], "paket-outbound-fun-games": [(window.__BASE__||"")+"img/layanan/seru-dan-kompak-outbound-batu-rombongan-mengikuti-outbound-dan.webp", "Seru dan Kompak Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "paket-outbound-lengkap": [(window.__BASE__||"")+"img/layanan/paket-outbound-batu-malang-rombongan-mengikuti-outbound-dan-fun.webp", "Paket Outbound Batu Malang — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "paket-atv-adventure": [(window.__BASE__||"")+"img/layanan/atv-adventure-batu-malang-peserta-mengendarai-atv-di-jalur.webp", "ATV Adventure Batu Malang — peserta mengendarai ATV di jalur tanah dan sungai dengan pendampingan instruktur bersama Gemilang Katun Outbound"], "paket-bromo-sunrise": [(window.__BASE__||"")+"img/layanan/sewa-jeep-dan-outbound-bromo-rombongan-gathering-dan-outbound.webp", "Sewa Jeep dan Outbound Bromo — rombongan gathering dan outbound bersama armada Jeep Hardtop Gemilang Katun Outbound di kawasan Bromo"], "paket-custom-sekolah-kampus-eo": [(window.__BASE__||"")+"img/blog/gathering-dan-team-building-batu-malang-rombongan-perusahaan-dan.webp", "Gathering dan Team Building Batu Malang — rombongan perusahaan dan komunitas mengikuti gathering outbound bersama Gemilang Katun Outbound di Batu Malang"], "paket-outbound-mojokerto": [(window.__BASE__||"")+"img/blog/gathering-dan-outbound-batu-rombongan-mengikuti-outbound-dan-fun.webp", "Gathering dan Outbound Batu — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"], "paket-outbound-perusahaan-malang": [(window.__BASE__||"")+"img/layanan/corporate-team-building-batu-rombongan-mengikuti-team-building-terstruktur.webp", "Paket Outbound Perusahaan Malang & Batu — rombongan karyawan mengikuti corporate outbound dan team building terstruktur bersama Gemilang Katun Outbound di Batu Malang"], "paket-gathering-perusahaan-malang": [(window.__BASE__||"")+"img/blog/foto-bersama-rombongan-gathering-perusahaan-peserta-paket-outbound-malang.webp", "Paket Gathering Perusahaan Malang & Batu — foto bersama rombongan gathering perusahaan peserta Paket Outbound Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-8": [(window.__BASE__||"")+"img/blog/rombongan-outbound-di-kawasan-coban-batu-malang-bersama-gemilang.webp", "Rombongan outbound di kawasan Coban Batu Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-9": [(window.__BASE__||"")+"img/blog/peserta-paintball-dan-war-game-airsoft-di-malang-bersama.webp", "Peserta paintball dan war game airsoft di Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-10": [(window.__BASE__||"")+"img/blog/panitia-menyusun-rab-gathering-perusahaan-di-malang-bersama-gemilang.webp", "Panitia menyusun RAB gathering perusahaan di Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-11": [(window.__BASE__||"")+"img/blog/rundown-outbound-satu-hari-rombongan-di-malang-bersama-gemilang.webp", "Rundown outbound satu hari rombongan di Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-12": [(window.__BASE__||"")+"img/blog/rombongan-rafting-sungai-brantas-kota-batu-rute-12-km.webp", "Rombongan rafting Sungai Brantas Kota Batu rute 12 km bersama Gemilang Katun Outbound", [1200, 630]], "artikel-13": [(window.__BASE__||"")+"img/blog/konvoi-jeep-4x4-offroad-batu-malang-bersama-gemilang-katun.webp", "Konvoi Jeep 4x4 offroad Batu Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-14": [(window.__BASE__||"")+"img/blog/outbound-rombongan-di-pantai-malang-selatan-bersama-gemilang-katun.webp", "Outbound rombongan di pantai Malang Selatan bersama Gemilang Katun Outbound", [1200, 630]], "artikel-15": [(window.__BASE__||"")+"img/blog/employee-gathering-dan-family-gathering-outbound-malang-bersama-gemilang.webp", "Employee gathering dan family gathering outbound Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-16": [(window.__BASE__||"")+"img/blog/decision-maker-memilih-vendor-outbound-malang-untuk-perusahaan.webp", "Decision maker memilih vendor outbound Malang untuk perusahaan", [1200, 630]], "artikel-17": [(window.__BASE__||"")+"img/blog/peserta-outbound-sekolah-dan-komunitas-di-batu-malang-bersama.webp", "Peserta outbound sekolah dan komunitas di Batu Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-18": [(window.__BASE__||"")+"img/blog/gathering-perusahaan-menginap-2-hari-1-malam-di-malang.webp", "Gathering perusahaan menginap 2 hari 1 malam di Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-19": [(window.__BASE__||"")+"img/blog/camping-dan-glamping-rombongan-di-coban-rondo-batu-bersama.webp", "Camping dan glamping rombongan di Coban Rondo Batu bersama Gemilang Katun Outbound", [1200, 630]], "artikel-20": [(window.__BASE__||"")+"img/blog/karyawan-mengikuti-team-building-outbound-di-malang-bersama-gemilang.webp", "Karyawan mengikuti team building outbound di Malang bersama Gemilang Katun Outbound", [1200, 630]], "artikel-21": [(window.__BASE__||"")+"img/blog/outbound-perusahaan-di-trawas-dan-pacet-mojokerto-bersama-gemilang.webp", "Outbound perusahaan di Trawas dan Pacet Mojokerto bersama Gemilang Katun Outbound", [1200, 630]], "artikel-22": [(window.__BASE__||"")+"img/blog/outbound-gathering-atau-team-building-untuk-perusahaan-bersama-gemilang.webp", "Outbound, gathering, atau team building untuk perusahaan bersama Gemilang Katun Outbound", [1200, 630]], "artikel-23": [(window.__BASE__||"")+"img/blog/lokasi-outbound-batu-malang-untuk-100-peserta-atau-lebih.webp", "Lokasi outbound Batu Malang untuk 100 peserta atau lebih bersama Gemilang Katun Outbound", [1200, 630]], "artikel-24": [(window.__BASE__||"")+"img/blog/ide-fun-games-dan-ice-breaking-gathering-perusahaan-bersama.webp", "Ide fun games dan ice breaking gathering perusahaan bersama Gemilang Katun Outbound", [1200, 630]]};
  var ogPair = OGIMG[name] || [(window.__BASE__||"")+"img/blog/seru-dan-kompak-outbound-batu-dengan-permainan-bola-raksasa-2.webp", "Seru dan Kompak Outbound Batu dengan permainan bola raksasa — rombongan mengikuti outbound dan fun games bersama fasilitator Gemilang Katun Outbound di Batu Malang"];
  var ogImgUrl = "https://paketoutboundmalang.biz.id/" + ogPair[0];
  var ogi = document.querySelector('meta[property="og:image"]');
  if(ogi) ogi.setAttribute("content", ogImgUrl);
  setMeta("ogImageAlt", ogPair[1]); setMeta("twImage", ogImgUrl); setMeta("twImageAlt", ogPair[1]);
  setMeta("ogImageWidth", ogPair[2] ? ogPair[2][0] : ""); setMeta("ogImageHeight", ogPair[2] ? ogPair[2][1] : ""); setMeta("ogImageType", ogPair[2] ? "image/webp" : "");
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
function setHash(name){ return;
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
    var slugs = ["cara-memilih-paket-outbound-malang","faktor-harga-paket-outbound-malang","outbound-team-building-malang-gathering-perusahaan","outbound-rafting-atau-paintball-malang","persiapan-ikut-outbound-malang","outbound-malang-atau-bromo-sunrise","desa-wisata-terbaik-kota-batu","outbound-coban-talun-rondo-rais-putri","paintball-atau-war-game-airsoft-malang","checklist-rab-gathering-perusahaan-malang","rundown-outbound-satu-hari-malang","rafting-sungai-brantas-batu","offroad-batu-coban-talun-bukit-jengkoang-coban-rondo","outbound-pantai-malang-selatan-panduan","employee-gathering-atau-family-gathering","cara-memilih-vendor-outbound-malang","outbound-sekolah-komunitas-batu","gathering-menginap-2-hari-1-malam-malang","camping-glamping-batu-coban-rondo-putri-payung-pinus","manfaat-outbound-untuk-karyawan","outbound-mojokerto-trawas-pacet-perusahaan","perbedaan-outbound-gathering-team-building","lokasi-outbound-batu-malang-100-peserta","ide-fun-games-ice-breaking-gathering-perusahaan"];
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
(document.getElementById("waForm") || {addEventListener:function(){}}).addEventListener("submit", function(e){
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

/* WebMCP: daftarkan alat reservasi untuk agent yang mendukungnya.
   Formulir di atas juga deklaratif (toolname/tooldescription), jadi agent
   dapat mengoperasikannya langsung dari accessibility tree. */
(function(){
  try {
    var mc = (navigator && navigator.modelContext) || (document && document.modelContext);
    if(!mc || typeof mc.registerTool !== "function") return;
    mc.registerTool({
      name: "reservasi_paket_outbound_malang",
      description: "Susun tautan WhatsApp reservasi Paket Outbound Malang ke Alinda 0822-1122-1909 dari nama panitia, tanggal kegiatan, jumlah peserta (minimum 20), paket yang diminati, dan catatan tambahan.",
      inputSchema: {
        type: "object",
        properties: {
          nama: {type: "string", description: "Nama panitia atau rombongan/perusahaan"},
          tanggal: {type: "string", description: "Tanggal kegiatan, format YYYY-MM-DD"},
          peserta: {type: "number", description: "Jumlah peserta, minimum 20"},
          paket: {type: "string", description: "Paket yang diminati, misalnya Paket Outbound Perusahaan Malang & Batu atau Paket Gathering Perusahaan Malang & Batu"},
          catatan: {type: "string", description: "Catatan tambahan opsional"}
        },
        required: ["nama", "tanggal", "peserta", "paket"]
      },
      execute: function(args){
        args = args || {};
        var tgl = args.tanggal || "...";
        if(args.tanggal){
          var d = new Date(args.tanggal + "T00:00:00");
          if(!isNaN(d)) tgl = d.toLocaleDateString("id-ID", {weekday:"long", day:"numeric", month:"long", year:"numeric"});
        }
        var msg = "Halo Alinda, saya " + (args.nama || "...") + " ingin bertanya tentang Paket Outbound Malang (Gemilang Katun Outbound).\n" +
          "Paket: " + (args.paket || "...") + "\n" +
          "Tanggal kegiatan: " + tgl + "\n" +
          "Jumlah peserta: " + (args.peserta || "...") + " orang" +
          (args.catatan ? "\nCatatan: " + args.catatan : "") +
          "\nMohon info ketersediaan dan penawarannya. Terima kasih.";
        return {content: [{type: "text", text: "Buka tautan WhatsApp berikut untuk mengirim reservasi ke Alinda: " + waLink(msg)}]};
      }
    });
  } catch(e) {}
})();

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
var heroStars = null;
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function initDecor(){
  var _heroLogo = document.getElementById("heroLogo"); if(_heroLogo) _heroLogo.insertAdjacentHTML("afterbegin", logoSceneSVG("H"));
  var _ctaLogo = document.getElementById("ctaLogo"); if(_ctaLogo) _ctaLogo.insertAdjacentHTML("afterbegin", logoSceneSVG("C"));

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
  heroStars = makeStars(document.querySelector(".hero"), smallScreen ? 28 : 60);
  makeStars(document.getElementById("homeCta"), smallScreen ? 20 : 40);
  initDecorFor(currentPage);
}
function initDecorFor(name){
  if(!name || decorDone[name]) return;
  decorDone[name] = true;
  var page = document.getElementById("page-" + name);
  if(!page) return;
  page.querySelectorAll(".page-hero, .lp-hero").forEach(function(h){ makeStars(h, smallScreen ? 10 : 18); });
  page.querySelectorAll(".cta:not(#homeCta)").forEach(function(c){ makeStars(c, smallScreen ? 12 : 22); });
}
function idleInit(){ initDecor(); ensureBlog(); ensureGaleri(); ensureLayanan(); ensureRelated(document); }
if("requestIdleCallback" in window){ requestIdleCallback(idleInit, {timeout: 2500}); }
else { setTimeout(idleInit, 600); }


route();
