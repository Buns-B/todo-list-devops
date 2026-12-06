const test = require("node:test");
const assert = require("node:assert");
const { ubahKeTeks, bacaDaftar } = require("./script.js");

test("menyimpan lalu membaca kembali menghasilkan daftar yang sama", () => {
  const daftar = [
    { id: 1, teks: "Belajar GitHub", mulai: "08:00", selesai: "09:30", deskripsi: "Latihan commit", tuntas: true },
    { id: 2, teks: "Istirahat", mulai: "", selesai: "", deskripsi: "", tuntas: false },
  ];
  assert.deepStrictEqual(bacaDaftar(ubahKeTeks(daftar)), daftar);
});

test("mengembalikan daftar kosong kalau belum ada data", () => {
  assert.deepStrictEqual(bacaDaftar(null), []);
  assert.deepStrictEqual(bacaDaftar(""), []);
});

test("mengembalikan daftar kosong kalau data rusak", () => {
  assert.deepStrictEqual(bacaDaftar("{rusak"), []);
});

test("mengembalikan daftar kosong kalau isinya bukan daftar", () => {
  assert.deepStrictEqual(bacaDaftar('{"a":1}'), []);
});

test("membuang item yang bentuknya salah dan melengkapi data yang kurang", () => {
  const teks = JSON.stringify([
    { teks: "Valid", mulai: "08:00", selesai: "09:00", deskripsi: "Lengkap" },
    { teks: 123 },
    null,
    "abc",
    { teks: "   " },
    { teks: "Tanpa jam" },
  ]);
  assert.deepStrictEqual(bacaDaftar(teks), [
    { id: 1, teks: "Valid", mulai: "08:00", selesai: "09:00", deskripsi: "Lengkap", tuntas: false },
    { id: 2, teks: "Tanpa jam", mulai: "", selesai: "", deskripsi: "", tuntas: false },
  ]);
});

test("data lama tanpa id dan tuntas mendapat id otomatis", () => {
  const teks = JSON.stringify([
    { teks: "A", mulai: "", selesai: "", deskripsi: "" },
    { teks: "B", mulai: "", selesai: "", deskripsi: "" },
  ]);
  const hasil = bacaDaftar(teks);
  assert.deepStrictEqual(hasil.map((t) => t.id), [1, 2]);
  assert.deepStrictEqual(hasil.map((t) => t.tuntas), [false, false]);
});

test("id yang sudah ada dipertahankan, id baru melanjutkan dari yang terbesar", () => {
  const teks = JSON.stringify([
    { id: 5, teks: "A", mulai: "", selesai: "", deskripsi: "", tuntas: false },
    { teks: "B", mulai: "", selesai: "", deskripsi: "" },
  ]);
  assert.deepStrictEqual(bacaDaftar(teks).map((t) => t.id), [5, 6]);
});

test("id ganda diberi id baru supaya tidak bentrok", () => {
  const teks = JSON.stringify([
    { id: 1, teks: "A", mulai: "", selesai: "", deskripsi: "", tuntas: false },
    { id: 1, teks: "B", mulai: "", selesai: "", deskripsi: "", tuntas: false },
  ]);
  assert.deepStrictEqual(bacaDaftar(teks).map((t) => t.id), [1, 2]);
});

test("penanda tuntas yang bukan true dianggap belum tuntas", () => {
  const teks = JSON.stringify([
    { id: 1, teks: "A", mulai: "", selesai: "", deskripsi: "", tuntas: "ya" },
    { id: 2, teks: "B", mulai: "", selesai: "", deskripsi: "", tuntas: true },
  ]);
  assert.deepStrictEqual(bacaDaftar(teks).map((t) => t.tuntas), [false, true]);
});