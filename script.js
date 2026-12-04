// Membersihkan data tugas: buang spasi di awal dan akhir teks
function bersihkanTugas(data) {
  return {
    teks: data.teks.trim(),
    mulai: data.mulai,
    selesai: data.selesai,
    deskripsi: data.deskripsi.trim(),
  };
}

// Memeriksa data tugas. Hasilnya pesan kesalahan, atau "" kalau data valid
function validasiTugas(data) {
  if (data.teks.trim() === "") {
    return "Nama tugas tidak boleh kosong.";
  }
  if (data.mulai !== "" && data.selesai !== "" && data.selesai <= data.mulai) {
    return "Jam selesai harus setelah jam mulai.";
  }
  return "";
}

// Menambah tugas ke daftar, hanya kalau datanya valid
function tambahTugas(daftar, data) {
  if (validasiTugas(data) !== "") {
    return daftar;
  }
  return daftar.concat(bersihkanTugas(data));
}

// Bagian ini hanya jalan di browser, karena butuh halaman web
if (typeof document !== "undefined") {
  let tugas = [];

  const inputTeks = document.getElementById("inputTugas");
  const inputMulai = document.getElementById("inputMulai");
  const inputSelesai = document.getElementById("inputSelesai");
  const inputDeskripsi = document.getElementById("inputDeskripsi");
  const tombol = document.getElementById("tombolTambah");
  const pesanError = document.getElementById("pesanError");
  const daftarElemen = document.getElementById("daftarTugas");

  // Membuat tulisan jam, misalnya "08:00 – 09:30"
  function formatJam(t) {
    if (t.mulai !== "" && t.selesai !== "") {
      return t.mulai + " – " + t.selesai;
    }
    if (t.mulai !== "") {
      return "Mulai " + t.mulai;
    }
    if (t.selesai !== "") {
      return "Selesai " + t.selesai;
    }
    return "";
  }

  // Menampilkan semua tugas di halaman
  function tampilkan() {
    daftarElemen.innerHTML = "";
    tugas.forEach(function (t) {
      const li = document.createElement("li");
      const isi = document.createElement("div");
      isi.className = "isi";

      const judul = document.createElement("p");
      judul.className = "judul";
      judul.textContent = t.teks;
      isi.appendChild(judul);

      const jamTeks = formatJam(t);
      if (jamTeks !== "") {
        const jam = document.createElement("p");
        jam.className = "jam";
        jam.textContent = jamTeks;
        isi.appendChild(jam);
      }

      if (t.deskripsi !== "") {
        const desk = document.createElement("p");
        desk.className = "deskripsi";
        desk.textContent = t.deskripsi;
        isi.appendChild(desk);
      }

      li.appendChild(isi);
      daftarElemen.appendChild(li);
    });
  }

  // Saat tombol diklik: periksa data, lalu tambah dan tampilkan
  tombol.addEventListener("click", function () {
    const data = {
      teks: inputTeks.value,
      mulai: inputMulai.value,
      selesai: inputSelesai.value,
      deskripsi: inputDeskripsi.value,
    };

    const pesan = validasiTugas(data);
    pesanError.textContent = pesan;
    if (pesan !== "") {
      return;
    }

    tugas = tambahTugas(tugas, data);
    inputTeks.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
    inputDeskripsi.value = "";
    tampilkan();
  });
}

// Agar fungsi bisa dipakai oleh file tes
if (typeof module !== "undefined") {
  module.exports = { tambahTugas, validasiTugas };
}