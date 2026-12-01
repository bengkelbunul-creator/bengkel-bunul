import test from "node:test";
import assert from "node:assert/strict";
import {
  getGaMeasurementId,
  trackConversionEvent,
} from "../src/lib/analytics.ts";

test("getGaMeasurementId accepts valid G- IDs and rejects empty or invalid values", () => {
  assert.equal(getGaMeasurementId("  G-ABC123XYZ  "), "G-ABC123XYZ");
  assert.equal(getGaMeasurementId(""), null);
  assert.equal(getGaMeasurementId("   "), null);
  assert.equal(getGaMeasurementId("UA-12345-1"), null);
  assert.equal(getGaMeasurementId("G-"), null);
});

test("trackConversionEvent sends structured payload for reservation_submit and click events", () => {
  const calls: Array<{ cmd: string; name: string; params: Record<string, unknown> }> = [];
  const mockGtag = (
    cmd: "event",
    name: string,
    params?: Record<string, unknown>
  ) => {
    calls.push({ cmd, name, params: params ?? {} });
  };

  trackConversionEvent(
    {
      name: "reservation_submit",
      serviceCategory: "Servis Mesin",
      timeSlot: "pagi",
    },
    mockGtag
  );

  trackConversionEvent(
    {
      name: "whatsapp_click",
      location: "footer",
    },
    mockGtag
  );

  assert.deepEqual(calls, [
    {
      cmd: "event",
      name: "reservation_submit",
      params: { service_category: "Servis Mesin", time_slot: "pagi" },
    },
    {
      cmd: "event",
      name: "whatsapp_click",
      params: { location: "footer" },
    },
  ]);
});

test("trackConversionEvent is a safe no-op when gtag is unavailable (SSR or disabled)", () => {
  assert.doesNotThrow(() => {
    trackConversionEvent({ name: "phone_click", location: "hero" }, undefined);
  });
});
