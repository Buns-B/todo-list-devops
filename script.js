// Fungsi untuk menambah tugas ke dalam daftar
function tambahTugas(daftar, teks) {
  const bersih = teks.trim();
  if (bersih === "") {
    return daftar;
  }
  return daftar.concat(bersih);
}

// Bagian ini hanya jalan di browser, karena butuh halaman web
if (typeof document !== "undefined") {
  let tugas = [];

  const input = document.getElementById("inputTugas");
  const tombol = document.getElementById("tombolTambah");
  const daftarElemen = document.getElementById("daftarTugas");

  // Fungsi untuk menampilkan semua tugas di halaman
  function tampilkan() {
    daftarElemen.innerHTML = "";
    tugas.forEach(function (isi) {
      const li = document.createElement("li");
      li.textContent = isi;
      daftarElemen.appendChild(li);
    });
  }

  // Saat tombol diklik, tambah tugas lalu tampilkan
  tombol.addEventListener("click", function () {
    tugas = tambahTugas(tugas, input.value);
    input.value = "";
    tampilkan();
  });
}

// Agar fungsi tambahTugas bisa dipakai oleh file tes
if (typeof module !== "undefined") {
  module.exports = { tambahTugas };
}