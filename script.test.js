const test = require("node:test");
const assert = require("node:assert");
const { tambahTugas, validasiTugas, lintasHari } = require("./script.js");

test("menambah tugas lengkap dengan jam dan deskripsi", () => {
  const data = {
    teks: "Belajar GitHub",
    mulai: "08:00",
    selesai: "09:30",
    deskripsi: "Latihan commit dan pull request",
  };
  assert.deepStrictEqual(tambahTugas([], data), [data]);
});

test("jam dan deskripsi boleh dikosongkan", () => {
  const data = { teks: "Istirahat", mulai: "", selesai: "", deskripsi: "" };
  assert.deepStrictEqual(tambahTugas([], data), [data]);
});

test("menolak nama tugas yang kosong", () => {
  const data = { teks: "   ", mulai: "", selesai: "", deskripsi: "" };
  assert.strictEqual(validasiTugas(data), "Nama tugas tidak boleh kosong.");
  assert.deepStrictEqual(tambahTugas([], data), []);
});

test("menerima tugas yang melewati tengah malam", () => {
  const data = { teks: "Tidur", mulai: "23:00", selesai: "06:00", deskripsi: "" };
  assert.strictEqual(validasiTugas(data), "");
  assert.deepStrictEqual(tambahTugas([], data), [data]);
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
    { teks: "Kerjakan UAS", mulai: "", selesai: "", deskripsi: "Bab 4" },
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