const test = require("node:test");
const assert = require("node:assert");
const { ubahTugas } = require("./script.js");

// Pembantu untuk membuat tugas contoh
function buat(id, teks, tuntas = false) {
  return { id: id, teks: teks, mulai: "", selesai: "", deskripsi: "", tuntas: tuntas };
}

const dataBaru = {
  teks: "Rapat tim",
  mulai: "09:00",
  selesai: "10:30",
  deskripsi: "Bahas UAS",
};

test("mengubah nama, jam, dan deskripsi tugas yang dituju", () => {
  const hasil = ubahTugas([buat(1, "A"), buat(2, "B")], 2, dataBaru);
  assert.deepStrictEqual(hasil[1], { id: 2, ...dataBaru, tuntas: false });
});

test("tugas lain tidak berubah", () => {
  const hasil = ubahTugas([buat(1, "A"), buat(2, "B")], 2, dataBaru);
  assert.deepStrictEqual(hasil[0], buat(1, "A"));
});

test("id dan status tuntas tugas yang diubah tetap", () => {
  const hasil = ubahTugas([buat(7, "A", true)], 7, dataBaru);
  assert.strictEqual(hasil[0].id, 7);
  assert.strictEqual(hasil[0].tuntas, true);
});

test("tidak mengubah daftar asli", () => {
  const daftar = [buat(1, "A")];
  ubahTugas(daftar, 1, dataBaru);
  assert.strictEqual(daftar[0].teks, "A");
});

test("membuang spasi di awal dan akhir teks", () => {
  const data = { teks: "  Rapat  ", mulai: "", selesai: "", deskripsi: "  Catatan  " };
  const hasil = ubahTugas([buat(1, "A")], 1, data);
  assert.strictEqual(hasil[0].teks, "Rapat");
  assert.strictEqual(hasil[0].deskripsi, "Catatan");
});

test("menolak nama tugas yang kosong", () => {
  const daftar = [buat(1, "A")];
  const data = { teks: "   ", mulai: "", selesai: "", deskripsi: "" };
  assert.deepStrictEqual(ubahTugas(daftar, 1, data), daftar);
});

test("menolak jam selesai yang sama dengan jam mulai", () => {
  const daftar = [buat(1, "A")];
  const data = { teks: "Rapat", mulai: "10:00", selesai: "10:00", deskripsi: "" };
  assert.deepStrictEqual(ubahTugas(daftar, 1, data), daftar);
});

test("menerima jam yang melewati tengah malam", () => {
  const data = { teks: "Tidur", mulai: "23:00", selesai: "06:00", deskripsi: "" };
  const hasil = ubahTugas([buat(1, "A")], 1, data);
  assert.strictEqual(hasil[0].mulai, "23:00");
  assert.strictEqual(hasil[0].selesai, "06:00");
});

test("id yang tidak ditemukan tidak mengubah daftar", () => {
  const daftar = [buat(1, "A")];
  assert.deepStrictEqual(ubahTugas(daftar, 99, dataBaru), daftar);
});