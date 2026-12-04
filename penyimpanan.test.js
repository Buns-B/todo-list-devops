const test = require("node:test");
const assert = require("node:assert");
const { ubahKeTeks, bacaDaftar } = require("./script.js");

test("menyimpan lalu membaca kembali menghasilkan daftar yang sama", () => {
  const daftar = [
    { teks: "Belajar GitHub", mulai: "08:00", selesai: "09:30", deskripsi: "Latihan commit" },
    { teks: "Istirahat", mulai: "", selesai: "", deskripsi: "" },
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
    { teks: "Valid", mulai: "08:00", selesai: "09:00", deskripsi: "Lengkap" },
    { teks: "Tanpa jam", mulai: "", selesai: "", deskripsi: "" },
  ]);
});