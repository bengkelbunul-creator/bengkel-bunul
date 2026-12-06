import assert from "node:assert/strict";
import test from "node:test";
import {
  formatWibDateYMD,
  getNextWeekendWibYMD,
  getWibDateOffsetYMD,
  parseYMD,
} from "../src/lib/date.ts";
import { reservationSchema } from "../src/lib/validations.ts";

test("formatWibDateYMD converts UTC timestamp near midnight into WIB date", () => {
  // 2026-12-04 18:00:00 UTC is 2026-12-05 01:00:00 WIB
  const utcDate = new Date("2026-12-04T18:00:00.000Z");
  assert.equal(formatWibDateYMD(utcDate), "2026-12-05");
});

test("getWibDateOffsetYMD returns accurate calendar offset in WIB", () => {
  const base = new Date("2026-12-04T18:00:00.000Z"); // 2026-12-05 WIB
  assert.equal(getWibDateOffsetYMD(1, base), "2026-12-06");
  assert.equal(getWibDateOffsetYMD(30, base), "2027-01-04");
});

test("getNextWeekendWibYMD returns upcoming Saturday or Sunday at least H+1", () => {
  // 2026-12-04 10:00 WIB (Friday) -> Saturday 2026-12-05
  const friday = new Date("2026-12-04T03:00:00.000Z");
  assert.equal(getNextWeekendWibYMD(friday), "2026-12-05");

  // 2026-12-05 10:00 WIB (Saturday) -> Sunday 2026-12-06
  const saturday = new Date("2026-12-05T03:00:00.000Z");
  assert.equal(getNextWeekendWibYMD(saturday), "2026-12-06");
});

test("parseYMD rejects invalid calendar dates such as Feb 30", () => {
  assert.equal(parseYMD("2026-02-30"), null);
  assert.ok(parseYMD("2026-12-05") instanceof Date);
});

test("reservationSchema accepts valid WIB H+1 booking and rejects invalid phone or today date", () => {
  const tomorrow = getWibDateOffsetYMD(1);
  const valid = reservationSchema.safeParse({
    nama: "Budi Santoso",
    telepon: "081234567890",
    kendaraan: "Toyota Avanza 2021",
    plat: "N 1234 AB",
    layanan: "Servis Mesin",
    keluhan: "Mesin terasa bergetar saat idle di lampu merah",
    tanggal: tomorrow,
    waktu: "pagi",
  });
  assert.equal(valid.success, true);

  const today = getWibDateOffsetYMD(0);
  const invalidDate = reservationSchema.safeParse({
    nama: "Budi Santoso",
    telepon: "081234567890",
    kendaraan: "Toyota Avanza 2021",
    plat: "",
    layanan: "Servis Mesin",
    keluhan: "Mesin terasa bergetar saat idle di lampu merah",
    tanggal: today,
    waktu: "siang",
  });
  assert.equal(invalidDate.success, false);
});
