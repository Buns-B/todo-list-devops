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

// Mencari id untuk tugas baru: id terbesar yang ada, ditambah 1
function idBerikutnya(daftar) {
  let terbesar = 0;
  daftar.forEach(function (t) {
    if (t.id > terbesar) {
      terbesar = t.id;
    }
  });
  return terbesar + 1;
}

// Menambah tugas ke daftar, hanya kalau datanya valid
function tambahTugas(daftar, data) {
  if (validasiTugas(data) !== "") {
    return daftar;
  }
  const tugasBaru = Object.assign({ id: idBerikutnya(daftar) }, bersihkanTugas(data), {
    tuntas: false,
  });
  return daftar.concat(tugasBaru);
}

// Membalik status satu tugas (belum tuntas <-> tuntas) berdasarkan id.
// Tugas lain tidak berubah, dan daftar aslinya tidak diubah
function ubahStatus(daftar, id) {
  return daftar.map(function (t) {
    if (t.id === id) {
      return Object.assign({}, t, { tuntas: !t.tuntas });
    }
    return t;
  });
}

// Menghapus satu tugas berdasarkan id.
// Tugas lain tidak berubah, dan daftar aslinya tidak diubah
function hapusTugas(daftar, id) {
  return daftar.filter(function (t) {
    return t.id !== id;
  });
}

// Mengubah isi satu tugas (nama, jam, deskripsi) berdasarkan id.
// id dan status tuntas tetap. Kalau data tidak valid, daftar tidak berubah
function ubahTugas(daftar, id, data) {
  if (validasiTugas(data) !== "") {
    return daftar;
  }
  const bersih = bersihkanTugas(data);
  return daftar.map(function (t) {
    if (t.id === id) {
      return Object.assign({}, t, bersih);
    }
    return t;
  });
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

  // Tahap 1: ambil item yang valid dan bersihkan isinya
  const hasil = [];
  data.forEach(function (item) {
    if (item === null || typeof item !== "object") {
      return;
    }
    if (typeof item.teks !== "string" || item.teks.trim() === "") {
      return;
    }
    const idValid = Number.isInteger(item.id) && item.id > 0;
    hasil.push({
      id: idValid ? item.id : null,
      teks: item.teks.trim(),
      mulai: typeof item.mulai === "string" ? item.mulai : "",
      selesai: typeof item.selesai === "string" ? item.selesai : "",
      deskripsi: typeof item.deskripsi === "string" ? item.deskripsi.trim() : "",
      tuntas: item.tuntas === true,
    });
  });

  // Tahap 2: pertahankan id yang valid dan tidak ganda, kosongkan sisanya
  const dipakai = new Set();
  let terbesar = 0;
  hasil.forEach(function (t) {
    if (t.id !== null && !dipakai.has(t.id)) {
      dipakai.add(t.id);
      if (t.id > terbesar) {
        terbesar = t.id;
      }
    } else {
      t.id = null;
    }
  });

  // Tahap 3: beri id baru untuk item yang belum punya
  hasil.forEach(function (t) {
    if (t.id === null) {
      terbesar += 1;
      t.id = terbesar;
    }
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
  // id tugas yang sedang diedit. null berarti form dalam mode tambah
  let idDiedit = null;

  const inputTeks = document.getElementById("inputTugas");
  const inputMulai = document.getElementById("inputMulai");
  const inputSelesai = document.getElementById("inputSelesai");
  const inputDeskripsi = document.getElementById("inputDeskripsi");
  const tombol = document.getElementById("tombolTambah");
  const tombolBatal = document.getElementById("tombolBatal");
  const labelEdit = document.getElementById("labelEdit");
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

  // Menghilangkan satu baris dari halaman dengan animasi.
  // Data sudah dihapus lebih dulu, ini hanya urusan tampilan
  function hilangkanBaris(li) {
    let sudah = false;
    function bereskan() {
      if (sudah) {
        return;
      }
      sudah = true;
      li.remove();
    }

    // Ukur tinggi baris dulu supaya animasi menyusutnya mulus
    li.style.setProperty("--tinggi", li.offsetHeight + "px");
    li.classList.add("menghapus");
    li.addEventListener("animationend", bereskan);
    // Pengaman: kalau animasi tidak berjalan, baris tetap dibuang
    setTimeout(bereskan, 800);
  }

  // Mengosongkan form dan kembali ke mode tambah
  function keluarModeEdit() {
    idDiedit = null;
    inputTeks.value = "";
    inputMulai.value = "";
    inputSelesai.value = "";
    inputDeskripsi.value = "";
    pesanError.textContent = "";
    tombol.textContent = "Tambah";
    tombolBatal.hidden = true;
    labelEdit.hidden = true;
  }

  // Mengisi form dengan data satu tugas dan masuk ke mode edit
  function masukModeEdit(t) {
    idDiedit = t.id;
    inputTeks.value = t.teks;
    inputMulai.value = t.mulai;
    inputSelesai.value = t.selesai;
    inputDeskripsi.value = t.deskripsi;
    pesanError.textContent = "";
    tombol.textContent = "Simpan perubahan";
    tombolBatal.hidden = false;
    labelEdit.hidden = false;
    tampilkan();
    inputTeks.focus();
  }

  // Menampilkan semua tugas di halaman
  function tampilkan() {
    daftarElemen.innerHTML = "";
    tugas.forEach(function (t) {
      const li = document.createElement("li");
      if (t.tuntas) {
        li.classList.add("tuntas");
      }
      if (t.id === idDiedit) {
        li.classList.add("diedit");
      }

      const centang = document.createElement("input");
      centang.type = "checkbox";
      centang.className = "centang";
      centang.checked = t.tuntas;
      centang.setAttribute("aria-label", "Tandai selesai: " + t.teks);
      centang.addEventListener("change", function () {
        tugas = ubahStatus(tugas, t.id);
        simpanKeBrowser(tugas);
        tampilkan();
      });
      li.appendChild(centang);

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

      const aksi = document.createElement("div");
      aksi.className = "aksi";

      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "tombol-edit";
      edit.textContent = "Edit";
      edit.setAttribute("aria-label", "Edit tugas: " + t.teks);
      edit.addEventListener("click", function () {
        masukModeEdit(t);
      });
      aksi.appendChild(edit);

      const hapus = document.createElement("button");
      hapus.type = "button";
      hapus.className = "tombol-hapus";
      hapus.textContent = "Hapus";
      hapus.setAttribute("aria-label", "Hapus tugas: " + t.teks);
      hapus.addEventListener("click", function () {
        tugas = hapusTugas(tugas, t.id);
        simpanKeBrowser(tugas);
        // Kalau tugas yang sedang diedit dihapus, form kembali ke mode tambah
        if (idDiedit === t.id) {
          keluarModeEdit();
        }
        hapus.disabled = true;
        hilangkanBaris(li);
      });
      aksi.appendChild(hapus);

      li.appendChild(aksi);
      daftarElemen.appendChild(li);
    });
  }

  // Saat tombol utama diklik: periksa data, lalu tambah atau simpan perubahan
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

    if (idDiedit !== null) {
      tugas = ubahTugas(tugas, idDiedit, data);
    } else {
      tugas = tambahTugas(tugas, data);
    }
    simpanKeBrowser(tugas);
    keluarModeEdit();
    tampilkan();
  });

  // Saat tombol Batal diklik: buang perubahan dan kembali ke mode tambah
  tombolBatal.addEventListener("click", function () {
    keluarModeEdit();
    tampilkan();
  });

  // Saat halaman dibuka, tampilkan tugas yang tersimpan
  tampilkan();
}

// Agar fungsi bisa dipakai oleh file tes
if (typeof module !== "undefined") {
  module.exports = {
    tambahTugas,
    validasiTugas,
    lintasHari,
    ubahStatus,
    hapusTugas,
    ubahTugas,
    ubahKeTeks,
    bacaDaftar,
  };
}