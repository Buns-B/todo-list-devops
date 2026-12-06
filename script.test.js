const test = require("node:test");
const assert = require("node:assert");
const { tambahTugas, validasiTugas, lintasHari, ubahStatus } = require("./script.js");

// Pembantu untuk membuat tugas contoh
function buat(id, teks, tuntas = false) {
  return { id: id, teks: teks, mulai: "", selesai: "", deskripsi: "", tuntas: tuntas };
}

test("menambah tugas lengkap dengan jam dan deskripsi", () => {
  const data = {
    teks: "Belajar GitHub",
    mulai: "08:00",
    selesai: "09:30",
    deskripsi: "Latihan commit dan pull request",
  };
  assert.deepStrictEqual(tambahTugas([], data), [{ id: 1, ...data, tuntas: false }]);
});

test("jam dan deskripsi boleh dikosongkan", () => {
  const data = { teks: "Istirahat", mulai: "", selesai: "", deskripsi: "" };
  assert.deepStrictEqual(tambahTugas([], data), [{ id: 1, ...data, tuntas: false }]);
});

test("menolak nama tugas yang kosong", () => {
  const data = { teks: "   ", mulai: "", selesai: "", deskripsi: "" };
  assert.strictEqual(validasiTugas(data), "Nama tugas tidak boleh kosong.");
  assert.deepStrictEqual(tambahTugas([], data), []);
});

test("menerima tugas yang melewati tengah malam", () => {
  const data = { teks: "Tidur", mulai: "23:00", selesai: "06:00", deskripsi: "" };
  assert.strictEqual(validasiTugas(data), "");
  assert.deepStrictEqual(tambahTugas([], data), [{ id: 1, ...data, tuntas: false }]);
});

test("menolak jam selesai yang sama dengan jam mulai", () => {
  const data = { teks: "Rapat", mulai: "10:00", selesai: "10:00", deskripsi: "" };
  assert.strictEqual(
    validasiTugas(data),
    "Jam selesai tidak boleh sama dengan jam mulai."
  );
  assert.deepStrictEqual(tambahTugas([], data), []);
});

test("membuang spasi di awal dan akhir teks", () => {
  const data = { teks: "  Kerjakan UAS  ", mulai: "", selesai: "", deskripsi: "  Bab 4  " };
  assert.deepStrictEqual(tambahTugas([], data), [
    { id: 1, teks: "Kerjakan UAS", mulai: "", selesai: "", deskripsi: "Bab 4", tuntas: false },
  ]);
});

test("mengenali tugas yang melewati tengah malam", () => {
  assert.strictEqual(lintasHari({ mulai: "23:00", selesai: "06:00" }), true);
});

test("tugas di hari yang sama tidak dianggap lintas hari", () => {
  assert.strictEqual(lintasHari({ mulai: "08:00", selesai: "09:30" }), false);
});

test("tidak lintas hari kalau salah satu jam kosong", () => {
  assert.strictEqual(lintasHari({ mulai: "23:00", selesai: "" }), false);
  assert.strictEqual(lintasHari({ mulai: "", selesai: "06:00" }), false);
});

test("tugas baru belum tuntas dan id bertambah berurutan", () => {
  const a = { teks: "Satu", mulai: "", selesai: "", deskripsi: "" };
  const b = { teks: "Dua", mulai: "", selesai: "", deskripsi: "" };
  const hasil = tambahTugas(tambahTugas([], a), b);
  assert.deepStrictEqual(hasil.map((t) => t.id), [1, 2]);
  assert.deepStrictEqual(hasil.map((t) => t.tuntas), [false, false]);
});

test("id baru melanjutkan dari id terbesar yang ada", () => {
  const daftar = [buat(1, "A"), buat(5, "B")];
  const hasil = tambahTugas(daftar, { teks: "C", mulai: "", selesai: "", deskripsi: "" });
  assert.strictEqual(hasil[2].id, 6);
});

test("mencentang hanya tugas yang dituju dan tidak mengubah daftar asli", () => {
  const daftar = [buat(1, "A"), buat(2, "B")];
  const hasil = ubahStatus(daftar, 2);
  assert.deepStrictEqual(hasil.map((t) => t.tuntas), [false, true]);
  assert.strictEqual(daftar[1].tuntas, false);
});

test("membatalkan centang tugas yang sudah tuntas", () => {
  const daftar = [buat(1, "A", true)];
  const hasil = ubahStatus(daftar, 1);
  assert.strictEqual(hasil[0].tuntas, false);
});

test("id yang tidak ditemukan tidak mengubah daftar", () => {
  const daftar = [buat(1, "A")];
  assert.deepStrictEqual(ubahStatus(daftar, 99), daftar);
});