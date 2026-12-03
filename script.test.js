const test = require("node:test");
const assert = require("node:assert");
const { tambahTugas } = require("./script.js");

test("menambah tugas baru ke daftar", () => {
  const hasil = tambahTugas([], "Belajar GitHub");
  assert.deepStrictEqual(hasil, ["Belajar GitHub"]);
});

test("menolak tugas yang kosong", () => {
  const hasil = tambahTugas([], "   ");
  assert.deepStrictEqual(hasil, []);
});

test("membuang spasi di awal dan akhir tugas", () => {
  const hasil = tambahTugas([], "  Kerjakan UAS  ");
  assert.deepStrictEqual(hasil, ["Kerjakan UAS"]);
});