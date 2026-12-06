const test = require("node:test");
const assert = require("node:assert");
const { hapusTugas } = require("./script.js");

// Pembantu untuk membuat tugas contoh
function buat(id, teks) {
  return { id: id, teks: teks, mulai: "", selesai: "", deskripsi: "", tuntas: false };
}

test("menghapus hanya tugas yang dituju", () => {
  const daftar = [buat(1, "A"), buat(2, "B"), buat(3, "C")];
  assert.deepStrictEqual(hapusTugas(daftar, 2), [buat(1, "A"), buat(3, "C")]);
});

test("tidak mengubah daftar asli", () => {
  const daftar = [buat(1, "A"), buat(2, "B")];
  hapusTugas(daftar, 1);
  assert.strictEqual(daftar.length, 2);
});

test("id yang tidak ditemukan tidak mengubah isi daftar", () => {
  const daftar = [buat(1, "A")];
  assert.deepStrictEqual(hapusTugas(daftar, 99), daftar);
});

test("menghapus satu-satunya tugas menghasilkan daftar kosong", () => {
  assert.deepStrictEqual(hapusTugas([buat(1, "A")], 1), []);
});

test("id tugas yang tersisa tidak berubah", () => {
  const daftar = [buat(1, "A"), buat(2, "B"), buat(3, "C")];
  assert.deepStrictEqual(hapusTugas(daftar, 1).map((t) => t.id), [2, 3]);
});