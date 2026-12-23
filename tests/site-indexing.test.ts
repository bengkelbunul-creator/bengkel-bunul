import test from "node:test";
import assert from "node:assert/strict";
import {
  BUSINESS_INFO,
  getGoogleMapsEmbedUrl,
  getGoogleMapsPlaceUrl,
  getRobotsConfig,
  isIndexingAllowed,
} from "../src/lib/site.ts";

test("isIndexingAllowed returns false on Netlify deploy-preview or branch-deploy", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "deploy-preview",
      URL: "https://bengkelbunul.co.id",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    false
  );

  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "branch-deploy",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    false
  );
});

test("isIndexingAllowed returns false when Netlify production still uses netlify.app URL", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      URL: "https://bengkel-bunul.netlify.app",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    false
  );
});

test("isIndexingAllowed returns true on canonical Netlify production even when DEPLOY_PRIME_URL uses netlify.app", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      URL: "https://bengkelbunul.co.id",
      DEPLOY_PRIME_URL: "https://main--bengkel-bunul.netlify.app",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    true
  );
});

test("isIndexingAllowed returns false when NEXT_PUBLIC_SITE_URL is unset or non-canonical", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      URL: "https://bengkelbunul.co.id",
    }),
    false
  );

  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      NEXT_PUBLIC_SITE_URL: "https://bengkel-bunul.netlify.app",
    }),
    false
  );

  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id/staging",
    }),
    false
  );
});

test("isIndexingAllowed returns true only on canonical Netlify production", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      CONTEXT: "production",
      URL: "https://bengkelbunul.co.id",
      DEPLOY_PRIME_URL: "https://bengkelbunul.co.id",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id/",
    }),
    true
  );
});

test("getRobotsConfig disallows crawling when indexing is blocked and omits sitemap", () => {
  assert.deepEqual(
    getRobotsConfig({
      NODE_ENV: "production",
      CONTEXT: "deploy-preview",
      NEXT_PUBLIC_SITE_URL: "https://bengkel-bunul.netlify.app",
    }),
    {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    }
  );
});

test("getRobotsConfig allows crawling and exposes canonical sitemap on production", () => {
  assert.deepEqual(
    getRobotsConfig({
      NODE_ENV: "production",
      CONTEXT: "production",
      URL: "https://bengkelbunul.co.id",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    {
      rules: [
        {
          userAgent: "*",
          allow: "/",
        },
        {
          userAgent: [
            "OAI-SearchBot",
            "ChatGPT-User",
            "GPTBot",
            "ClaudeBot",
            "PerplexityBot",
          ],
          allow: "/",
        },
      ],
      sitemap: "https://bengkelbunul.co.id/sitemap.xml",
    }
  );
});

test("BUSINESS_INFO holds verified Workshop coordinates and Place ID metadata", () => {
  assert.deepEqual(BUSINESS_INFO.coordinates, {
    latitude: -7.969837,
    longitude: 112.6488197,
  });
  assert.equal(BUSINESS_INFO.googlePlaceId, "ChIJnQQkukgo1i0R3lHQblZOyZM");
  assert.equal(
    BUSINESS_INFO.googleMapsFeatureId,
    "0x2dd62848ba24049d:0x93c94e566ed051de"
  );
});

test("getGoogleMapsPlaceUrl defaults to clean canonical Place URL without tracking params", () => {
  const previous = process.env.NEXT_PUBLIC_GMAPS_PLACE_URL;
  delete process.env.NEXT_PUBLIC_GMAPS_PLACE_URL;

  try {
    const placeUrl = getGoogleMapsPlaceUrl();
    const parsed = new URL(placeUrl);

    assert.equal(
      placeUrl,
      "https://www.google.com/maps/place/Bengkel+Bunul/@-7.9699185,112.6487897,21z/data=!4m6!3m5!1s0x2dd62848ba24049d:0x93c94e566ed051de!8m2!3d-7.969837!4d112.6488197!16s%2Fg%2F11c7vz_xv8"
    );
    assert.notEqual(parsed.host, "maps.app.goo.gl");
    assert.equal(parsed.searchParams.has("entry"), false);
    assert.equal(parsed.searchParams.has("g_ep"), false);
    assert.equal(parsed.searchParams.has("skid"), false);
  } finally {
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_GMAPS_PLACE_URL;
    } else {
      process.env.NEXT_PUBLIC_GMAPS_PLACE_URL = previous;
    }
  }
});

test("BUSINESS_INFO exposes distinct primary booking phone and secondary marketing phone", () => {
  assert.equal(BUSINESS_INFO.phoneDisplay, "0851-0020-7777");
  assert.equal(BUSINESS_INFO.phoneE164, "+6285100207777");
  assert.equal(BUSINESS_INFO.phoneHref, "tel:+6285100207777");

  assert.equal(BUSINESS_INFO.marketingPhoneDisplay, "0851-0945-0777");
  assert.equal(BUSINESS_INFO.marketingPhoneE164, "+6285109450777");
  assert.equal(BUSINESS_INFO.marketingPhoneHref, "tel:+6285109450777");

  assert.notEqual(BUSINESS_INFO.phoneE164, BUSINESS_INFO.marketingPhoneE164);
});

test("getGoogleMapsEmbedUrl defaults to verified Workshop pin and hex feature pair", () => {
  const previous = process.env.NEXT_PUBLIC_GMAPS_EMBED_URL;
  delete process.env.NEXT_PUBLIC_GMAPS_EMBED_URL;

  try {
    const embedUrl = getGoogleMapsEmbedUrl();
    assert.match(embedUrl, /^https:\/\/www\.google\.com\/maps\/embed\?pb=/);
    assert.ok(embedUrl.includes("!2d112.6488197!"));
    assert.ok(embedUrl.includes("!3d-7.969837!"));
    assert.ok(embedUrl.includes("0x2dd62848ba24049d%3A0x93c94e566ed051de"));
    assert.equal(embedUrl.includes("112.6372074"), false);
    assert.equal(embedUrl.includes("-7.9623831"), false);
    assert.equal(embedUrl.includes("0x2dd62908f51ec129"), false);
  } finally {
    if (previous === undefined) {
      delete process.env.NEXT_PUBLIC_GMAPS_EMBED_URL;
    } else {
      process.env.NEXT_PUBLIC_GMAPS_EMBED_URL = previous;
    }
  }
});
