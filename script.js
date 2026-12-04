// Membersihkan data tugas: buang spasi di awal dan akhir teks
function bersihkanTugas(data) {
  return {
    teks: data.teks.trim(),
    mulai: data.mulai,
    selesai: data.selesai,
    deskripsi: data.deskripsi.trim(),
  };
}

// Memeriksa apakah tugas selesai di hari berikutnya.
// Contoh: mulai 23:00, selesai 06:00. Jam selesai lebih awal berarti besok pagi
function lintasHari(data) {
  return data.mulai !== "" && data.selesai !== "" && data.selesai < data.mulai;
}

// Memeriksa data tugas. Hasilnya pesan kesalahan, atau "" kalau data valid
function validasiTugas(data) {
  if (data.teks.trim() === "") {
    return "Nama tugas tidak boleh kosong.";
  }
  if (data.mulai !== "" && data.selesai !== "" && data.selesai === data.mulai) {
    return "Jam selesai tidak boleh sama dengan jam mulai.";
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

// Mengubah daftar tugas menjadi teks agar bisa disimpan
function ubahKeTeks(daftar) {
  return JSON.stringify(daftar);
}

// Mengubah teks tersimpan menjadi daftar tugas.
// Kalau datanya kosong, rusak, atau salah bentuk, hasilnya daftar kosong
function bacaDaftar(teks) {
  if (typeof teks !== "string" || teks === "") {
    return [];
  }

  let data;
  try {
    data = JSON.parse(teks);
  } catch (e) {
    return [];
  }

  if (!Array.isArray(data)) {
    return [];
  }

  const hasil = [];
  data.forEach(function (item) {
    if (item === null || typeof item !== "object") {
      return;
    }
    if (typeof item.teks !== "string" || item.teks.trim() === "") {
      return;
    }
    hasil.push({
      teks: item.teks.trim(),
      mulai: typeof item.mulai === "string" ? item.mulai : "",
      selesai: typeof item.selesai === "string" ? item.selesai : "",
      deskripsi: typeof item.deskripsi === "string" ? item.deskripsi.trim() : "",
    });
  });
  return hasil;
}

// Bagian ini hanya jalan di browser, karena butuh halaman web
if (typeof document !== "undefined") {
  const KUNCI = "todo-list-tugas";

  // Menyimpan daftar ke penyimpanan browser
  function simpanKeBrowser(daftar) {
    try {
      localStorage.setItem(KUNCI, ubahKeTeks(daftar));
    } catch (e) {
      // Kalau browser menolak menyimpan, aplikasi tetap jalan tanpa penyimpanan
    }
  }

  // Membaca daftar dari penyimpanan browser
  function muatDariBrowser() {
    try {
      return bacaDaftar(localStorage.getItem(KUNCI));
    } catch (e) {
      return [];
    }
  }

  let tugas = muatDariBrowser();

  const inputTeks = document.getElementById("inputTugas");
  const inputMulai = document.getElementById("inputMulai");
  const inputSelesai = document.getElementById("inputSelesai");
  const inputDeskripsi = document.getElementById("inputDeskripsi");
  const tombol = document.getElementById("tombolTambah");
  const pesanError = document.getElementById("pesanError");
  const daftarElemen = document.getElementById("daftarTugas");

  // Membuat tulisan jam, misalnya "08:00 – 09:30" atau "23:00 – 06:00 (+1 hari)"
  function formatJam(t) {
    if (t.mulai !== "" && t.selesai !== "") {
      const teksJam = t.mulai + " – " + t.selesai;
      return lintasHari(t) ? teksJam + " (+1 hari)" : teksJam;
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

  // Saat tombol diklik: periksa data, lalu tambah, simpan, dan tampilkan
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
    simpanKeBrowser(tugas);
    inputTeks.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
    inputDeskripsi.value = "";
    tampilkan();
  });

  // Saat halaman dibuka, tampilkan tugas yang tersimpan
  tampilkan();
}

// Agar fungsi bisa dipakai oleh file tes
if (typeof module !== "undefined") {
  module.exports = { tambahTugas, validasiTugas, lintasHari, ubahKeTeks, bacaDaftar };
}