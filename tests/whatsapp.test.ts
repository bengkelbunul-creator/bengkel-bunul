import test from "node:test";
import assert from "node:assert/strict";
import { getWhatsAppNumber, getWhatsAppUrl } from "../src/lib/site.ts";

test("getWhatsAppNumber normalizes valid 62-prefixed numbers", () => {
  assert.equal(getWhatsAppNumber("  +62 851-0020-7777  "), "6285100207777");
  assert.equal(getWhatsAppNumber("(62) 812-3456-7890"), "6281234567890");
});

test("getWhatsAppNumber falls back to default when unset, quoted, or invalid", () => {
  assert.equal(getWhatsAppNumber(undefined), "6285100207777");
  assert.equal(getWhatsAppNumber(""), "6285100207777");
  assert.equal(getWhatsAppNumber("   "), "6285100207777");
  assert.equal(getWhatsAppNumber('"6281234567890"'), "6285100207777");
  assert.equal(getWhatsAppNumber("'6281234567890'"), "6285100207777");
  assert.equal(getWhatsAppNumber("085100207777"), "6285100207777");
  assert.equal(getWhatsAppNumber("62812"), "6285100207777");
});

test("getWhatsAppUrl builds bare and pre-filled wa.me links", () => {
  assert.equal(
    getWhatsAppUrl(undefined, "6281234567890"),
    "https://wa.me/6281234567890"
  );
  assert.equal(
    getWhatsAppUrl("   ", "6281234567890"),
    "https://wa.me/6281234567890"
  );
  assert.equal(
    getWhatsAppUrl(
      "Halo Bengkel Mobil Bunul, saya ingin konsultasi mengenai servis kendaraan saya.",
      "+62 812-3456-7890"
    ),
    "https://wa.me/6281234567890?text=Halo%20Bengkel%20Mobil%20Bunul%2C%20saya%20ingin%20konsultasi%20mengenai%20servis%20kendaraan%20saya."
  );
});
