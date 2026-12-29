# Losta Masta · The World of Losta V5

Halaman personal domain utama. Galeri karya berada di dua situs terpisah. Situs ini hanya menautkan keduanya di bagian kontak dan pencarian cepat.

## Menjalankan situs

1. Ekstrak ZIP. Jalankan `python -m http.server 8080` dari folder yang berisi README.md.
2. Buka [pratinjau](http://127.0.0.1:8080/dist/). Untuk pengujian lokal di Windows, perintah `py -m http.server 8080` juga bisa digunakan jika Python sudah terpasang.
3. Untuk hosting, salin **isi** folder dist ke document root domain utama. Pastikan index.html berada langsung di document root. Jangan menimpa folder subdomain website dan video.

Tanpa proses build, npm, API key atau database. Folder tests dan file di luar dist hanya untuk pengembangan. Font, ilustrasi kereta, maskot, logo dan tekstur planet disimpan lokal.

## Menyesuaikan cerita

- dist/index.html memuat perkenalan, perjalanan, meja kerja dan ajakan mengobrol.
- dist/profile.js menyimpan kontak, tautan subdomain dan delapan alat. Bila mengganti subdomain, sesuaikan juga href cadangan di index.html serta alamat tujuan yang diharapkan di verify.cjs dan tests/check.html.
- dist/space.js memuat lima peran di PLANETS. Judul di beranda berganti tiap 3,2 detik. Tombol Kenalan dulu membuka peran yang sedang tampil. Cerita berganti otomatis setiap sekitar 8,5 detik selama panel terlihat. Pilih tombol, ketuk planet, geser ke samping atau gunakan panah kiri dan kanan ketika planet terfokus. Pilihan manual bertahan sampai panel ditinggalkan.
- dist/app.js mengatur Tanya Komet, navigasi, waktu Jombang, tema dan tombol jeda. Tombol Ctrl+K atau Cmd+K membuka pencarian. Pertanyaan Komet memakai jawaban lokal yang bisa diubah di kometChat().
- dist/sky.js dan berkas komet mengatur kereta dan maskot. Ketuk Komet di langit tiga kali untuk hujan bintang. dist/lab.js mengatur eksperimen warna, gerak dan prompt.
- dist/personal.css dan dist/main.css memuat gaya responsif. Tema disimpan di browser dengan kunci lm:sky. Pengaturan kurangi gerakan pada perangkat dihormati saat halaman dibuka.
- Planet mengadaptasi pemilih planet [Spaceedu dari MotionSites.ai](https://motionsites.ai/design/space-planet) versi Free Code. Perender bola, tekstur prosedural, ilustrasi dan cerita menggantikan materi kelas dan klip template. texture.cjs adalah pembuat tekstur opsional yang menggunakan Node.js dan ImageMagick. Tekstur siap pakai sudah disertakan.

## Orbit alat

Delapan ikon berputar mengelilingi LM dalam 24 detik. Gerakan dihitung dari waktu aktif di dist/world.js. Angka 24000 adalah durasi putaran dalam milidetik. Koordinat ikon berubah tanpa memutar teks. Seret menyamping untuk memberi momentum atau pilih filter untuk menata ulang ikon. Pilih ikon untuk membaca detail. Putaran dijeda saat tombol ditahan atau difokuskan lewat keyboard. Saat kursor melintas atau setelah ikon diketuk, putaran tetap berjalan. Jeda global dan preferensi kurangi gerakan juga berlaku.

## Interaksi Komet Express

- dist/express.js menyimpan tiga catatan di notes serta palet waktu di hours. dist/express.css mengatur tampilan, warna pemandangan, tata letak tiket dan kartu pos.
- Sehari bersamaku memperlihatkan beberapa lapisan SVG bergerak dengan kecepatan berbeda. Pilih pagi, senja, atau malam untuk menetapkan suasana. Salin warna mengambil lima kode HEX. Jika akses clipboard dibatasi, tersedia teks untuk disalin manual.
- Tiket catatan berganti otomatis saat terlihat. Geser atau ketuk lembar teratas, pilih topik atau gunakan tombol panah ketika tiket terfokus. Setelah pilihan manual, pergantian otomatis berhenti dan pesan yang sama dipilih di kartu pos.
- Kartu pos dibuat sebagai PNG 1500 × 1000 piksel di browser. Nama hanya dipakai di halaman, tanpa penyimpanan di server atau pengiriman pesan. Pengunjung bisa mengganti nama, suasana dan pesan. Jika unduhan dibatasi di browser dalam aplikasi, pilih Buka gambar kemudian tekan lama atau klik kanan. Jalankan situs via HTTP atau HTTPS agar ekspor kanvas dapat memakai aset lokal satu origin.
- Ilustrasi kereta pagi dan malam disertakan dalam ukuran desktop dan HP. Efek gerak dijeda di luar layar, ketika tab tersembunyi dan ketika dialog terbuka.
- Referensi visual tambahan dari MotionSites.ai adalah [Wavebank](https://motionsites.ai/design/animated-cards) untuk tumpukan kartu dan [Kessler](https://motionsites.ai/design/vision-reveal) untuk transisi gambar saat digulir. Keduanya diterapkan dengan kode mandiri tanpa dependensi tambahan.

## Tambahan V5

- Tujuh kartu di bagian Sisi lain menggabungkan jam Jombang, ilustrasi kota, meja kerja, pose Komet, alur agen, prinsip pribadi, film dan fakta singkat. Ubah tulisan di dist/index.html dan dist/world.js. Ilustrasi kota bersifat dekoratif. Tautan ke OpenStreetMap membuka peta sebenarnya.
- Enam waktu di array day pada dist/express.js merupakan simulasi. Isi setiap entri dengan jam, aktivitas, indeks palet serta kode pose gambar. Teks cerita dan prinsip adalah draf yang bisa disesuaikan.
- Ikon medali membuka paspor. Perkembangan enam lencana menggunakan kunci lm:pass5 di localStorage pada browser yang sama. Tanpa penyimpanan lokal, pencapaian hanya berlaku selama halaman terbuka. Mode malam saat kunjungan pertama juga dihitung.
- dist/lab.js berisi simulasi agen berbasis skenario, peracik prompt, palet dan pratinjau gerak. Tidak ada agen sungguhan atau layanan berbayar. Hasil CSS gerak menyertakan loop animasi. Respons kursor Magnetic hanya aktif di pratinjau interaktif situs.
- dist/world.css dan dist/world.js mengatur tata letak tambahan, ilustrasi vektor, lencana, loncatan kecil di desktop, interaksi sentuh, filter dan orbit. Perjalanan Komet di HP ada di dist/komet-hops.js. Buka halaman dengan pengurangan gerak aktif untuk tampilan tenang.
- Untuk uji pengembangan, jalankan server lokal di alamat terpisah dari situs produksi karena tes juga menyentuh lencana dan tema browser.

## Pemeriksaan

Jalankan `node verify.cjs` dari folder utama. Dengan server lokal di atas, buka [tes HP](http://127.0.0.1:8080/tests/check.html?390) atau [tes desktop](http://127.0.0.1:8080/tests/check.html?1280). Gunakan tab aktif dan animasi normal. Hasil akhir yang diharapkan adalah DONE. Tes memeriksa susunan bagian, respons Komet, jeda, pergantian peran, gerakan delapan ikon, posisi logo, cerita planet, panorama, tiket, pembuatan dan pratinjau PNG, navigasi, eksperimen, alamat subdomain dan kontak. Tes tidak mengirim pesan atau mengakses subdomain. [Simulasi layar](http://127.0.0.1:8080/tests/view.html?390x844) menerima ukuran lebar dan tinggi. Simulasi tidak mengukur FPS pada HP fisik.
