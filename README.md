# Tugas-Front-End-EPW-ITS-2026-Triestan

readme akan dikerjakan

jummat pagi/ siang

penjelasan Code HTML:

1. yang pertama pasti ada struktur utama dari html itu sendiri, yang berisi seperti ini

```
   <!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kerjain EPW</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous" />
    <link rel="stylesheet" href="style.css" />
  </head>
```
bagian itu merupakan salah satu struktur yang tersedia untuk memulai html.

dan karena menggunakan boostrap, linkingnya akan berada disana, juga untuk melink style.css nya.

2. penjelasan body dan isinya:
```
  <body class="website-bg">
    <!-- Navigasi bagian atas -->
    <nav class="navbar custom-navbar">
      <div class="container-fluid">
        <div class="d-flex justify-content-evenly w-100">
          <span class="navbar-textEPW">Engineering</span>
          <span class="navbar-textEPW">Physics</span>
          <span class="navbar-textEPW">Weeks</span>
        </div>
      </div>
      <!-- akhir navigasi atas -->
    </nav>
    <!-- 4 foto tengah -->
    <div class="imageTF container vh-100 d-flex align-items-center justify-content-center">
      <div class="row justify-content-center g-3 g-md-4">
        <!-- Foto 1 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW1.jpg" alt="Foto 1" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 2 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW2.png" alt="Foto 2" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 3 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW3.jpg" alt="Foto 3" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 4 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW4 sponsor.jpg" alt="Foto 4" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>
      </div>
    </div>
    <!-- akhir 4 foto tengah -->
    <!-- tombol bawah -->
    <div class="fixed-bottom position-relative">
      <!-- Kotak Merah Tombol -->
      <button id="btnRed" class="kotak-merah-mobile d-block d-md-none position-absolute border-0 p-0 overflow-hidden">
        <img src="photo/ftirs.png" class="img-btn" alt="foto-merah" />
      </button>

      <div class="d-flex align-items-end">
        <div class="bar-hijau-bawah bg-success flex-grow-1 d-flex align-items-center p-3">
          <!-- Lingkaran Biru Kiri -->
          <button id="btnBlueLeft" class="lingkaran-biru rounded-circle border-0 p-0 overflow-hidden">
            <img src="photo/kampusits.png" class="img-btn" alt="foto-biru-1" />
          </button>
        </div>

        <div class="kotak-kuning-kanan bg-warning d-flex align-items-center justify-content-center">
          <!-- Lingkaran Biru dalam Kuning -->
          <button id="btnBlueRight" class="lingkaran-biru rounded-circle border-0 p-0 overflow-hidden">
            <img src="photo/tekfis.png" class="img-btn" alt="foto-biru-2" />
          </button>
        </div>
      </div>
    </div>
    <!-- akhir tombol bawah -->
    <script src="index.js"></script>
  </body>
```

dalam body sendiri, terbagi menjadi beberapa bagian yang akan ada di laman html itu, yang pertama:

```
    <!-- Navigasi bagian atas -->
    <nav class="navbar custom-navbar">
      <div class="container-fluid">
        <div class="d-flex justify-content-evenly w-100">
          <span class="navbar-textEPW">Engineering</span>
          <span class="navbar-textEPW">Physics</span>
          <span class="navbar-textEPW">Weeks</span>
        </div>
      </div>
      <!-- akhir navigasi atas -->
    </nav>
```
code itu merupakan bagian dari navigasi bar, yang akan bisa dilihat di atas layar, yang bertuliskan Egnineering Physics Weeks,

yang diambil dari boostrap itu dan diedit.

selanjutnya code untuk 4 foto yang ditengah
```
    <!-- 4 foto tengah -->
    <div class="imageTF container vh-100 d-flex align-items-center justify-content-center">
      <div class="row justify-content-center g-3 g-md-4">
        <!-- Foto 1 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW1.jpg" alt="Foto 1" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 2 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW2.png" alt="Foto 2" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 3 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW3.jpg" alt="Foto 3" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>

        <!-- Foto 4 -->
        <div class="col-6 col-md-4 d-flex justify-content-center">
          <span class="navbar-textEPW border p-2">
            <img src="photo/EPW4 sponsor.jpg" alt="Foto 4" class="rounded img-fluid" style="max-width: 100px" />
          </span>
        </div>
      </div>
    </div>
```
dibagian itu ditulis untuk membuat 4 container yang bisa diisi menggunakan foto yang diinginkan.

dengan aspek ukurang yang sudah diatur sebelumnya.

setup ukurannya yang utama akan ada dibarisan teratas, yang menjelaskan untuk membuat container ditengah dengan menggunakan satuan VH juga.

untuk memasukan foto foto disetiap kotak, akan dideklarasikan dengan menggunakan variabel baru dan diatur size fotonya agar tidak keluar dari kotak.

selanjutnya tentang bagian bawah dari website
```
    <!-- tombol bawah -->
    <div class="fixed-bottom position-relative">
      <!-- Kotak Merah Tombol -->
      <button id="btnRed" class="kotak-merah-mobile d-block d-md-none position-absolute border-0 p-0 overflow-hidden">
        <img src="photo/ftirs.png" class="img-btn" alt="foto-merah" />
      </button>

      <div class="d-flex align-items-end">
        <div class="bar-hijau-bawah bg-success flex-grow-1 d-flex align-items-center p-3">
          <!-- Lingkaran Biru Kiri -->
          <button id="btnBlueLeft" class="lingkaran-biru rounded-circle border-0 p-0 overflow-hidden">
            <img src="photo/kampusits.png" class="img-btn" alt="foto-biru-1" />
          </button>
        </div>

        <div class="kotak-kuning-kanan bg-warning d-flex align-items-center justify-content-center">
          <!-- Lingkaran Biru dalam Kuning -->
          <button id="btnBlueRight" class="lingkaran-biru rounded-circle border-0 p-0 overflow-hidden">
            <img src="photo/tekfis.png" class="img-btn" alt="foto-biru-2" />
          </button>
        </div>
      </div>
    </div>
    <!-- akhir tombol bawah -->
    <script src="index.js"></script>
```
pada bagian tersebut dibuat untuk membuat tampilan yang ada dibawah website, dan mendeklarasikan variabel baru

untuk mmenyimpang foto foto yang diinginkan. dan melink jika tombol itu dipencet, akan membawa user ke laman yang baru.

penjelasan kode CSS:
```
.website-bg {
  background-color: #333333;
}

.custom-navbar {
  background-color: #96f1ff;
}

.navbar-textEPW {
  color: #12872d;
  font-style: monospace;
  font-weight: bold;
}

.kotak-merah-mobile {
  width: 60px !important;
  height: 80px !important;

  bottom: 60px;
  left: 0;
  z-index: 999;
}
/* Atur untuk bar hijau */
.bar-hijau-bawah {
  height: 60px;
}

/* Atur untuk kotak kuning di pojok kanan */
.kotak-kuning-kanan {
  width: 120px;
  height: 120px;
}

/* Atur  untuk lingkaran biru */
.lingkaran-biru {
  width: 50px;
  height: 50px;
}

/* Atur untuk bar hijau panjang */
.bar-hijau-bawah {
  height: 60px;
}

/* Atur untuk kotak kuning  pojok kanan */
.kotak-kuning-kanan {
  width: 120px;
  height: 120px;
}

/* Atur  untuk lingkaran biru */
.lingkaran-biru {
  width: 50px;
  height: 50px;
}
/* Tambahkan ini ke class yang sudah ada sebelumnya */
.kotak-merah-mobile,
.lingkaran-biru {
  cursor: pointer;
  transition: transform 0.2s; /* Efek membesar saat dipencet */
}

.kotak-merah-mobile:active,
.lingkaran-biru:active {
  transform: scale(0.95);
}

/* Style untuk foto di dalam tombol */
.img-btn {
  width: 100%;
  height: 100%;
  object-fit: cover; /* supaya foto tidak gepeng */
  display: block;
}

.pake-foto {
  background-color: transparent !important;
  padding: 0;
}

```
di file style.css ini tidak banyak yang saya gunakan, karena masih bergantung ke html.

namun css berguna agar tidak berantakan di file html nya.

seperti untuk mengganti baground website, saya atur di css menggunakan warna #333333;

warna navigasi bar juga diganti di file css ini, dengan mendeklarasikan ulang classnya dari html ke css
```
.navbar-textEPW {
  color: #12872d;
  font-style: monospace;
  font-weight: bold;
}
```
yang membuat hasilnya mengganti warna, mengganti font ke monospace dan menulis kalimat dalam bold.

3. Penjelasan JavaScript
```
// Fungsi untuk pindah halaman
document.getElementById("btnRed").onclick = function () {
  window.location.href = "halaman-merah.html";
};

document.getElementById("btnBlueLeft").onclick = function () {
  window.location.href = "halaman-biru-kiri.html";
};

document.getElementById("btnBlueRight").onclick = function () {
  window.location.href = "halaman-biru-kanan.html";
};

function gantiKeFoto(idTombol, urlGambar) {
  const btn = document.getElementById(idTombol);
  const img = btn.querySelector("img");

  btn.classList.add("pake-foto");
  img.src = urlGambar;
  img.classList.remove("d-none");
}

```
semua tombol yang telah dibuat, akan di sambungkan dengan JavaScript yang berguna sebagai logikanya.

yang jika user menekan 3 tombol / gambar yang tersedia akan mengarahkannya ke lama yang lain.

yang dijelaskan di 
```
// Fungsi untuk pindah halaman
document.getElementById("btnRed").onclick = function () {
  window.location.href = "halaman-merah.html";
};
```
akan membawa user ke halaman yang baru.

sekian penjelasan codenya, terimakasih. 
