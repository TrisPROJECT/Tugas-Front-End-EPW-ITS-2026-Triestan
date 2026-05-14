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
