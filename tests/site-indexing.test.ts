import test from "node:test";
import assert from "node:assert/strict";
import { getRobotsConfig, isIndexingAllowed } from "../src/lib/site.ts";

test("isIndexingAllowed returns false on Vercel preview even with canonical site URL", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "preview",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    false
  );
});

test("isIndexingAllowed returns false when Vercel production still uses vercel.app domain", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "web-bengkel-bunul.vercel.app",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    false
  );
});

test("isIndexingAllowed returns false when NEXT_PUBLIC_SITE_URL is unset or non-canonical", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "bengkelbunul.co.id",
    }),
    false
  );

  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://web-bengkel-bunul.vercel.app",
    }),
    false
  );

  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id/staging",
    }),
    false
  );
});

test("isIndexingAllowed returns true only on canonical production", () => {
  assert.equal(
    isIndexingAllowed({
      NODE_ENV: "production",
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "bengkelbunul.co.id",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id/",
    }),
    true
  );
});

test("getRobotsConfig disallows crawling when indexing is blocked and omits sitemap", () => {
  assert.deepEqual(
    getRobotsConfig({
      NODE_ENV: "production",
      VERCEL_ENV: "preview",
      NEXT_PUBLIC_SITE_URL: "https://web-bengkel-bunul.vercel.app",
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
      VERCEL_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "bengkelbunul.co.id",
      NEXT_PUBLIC_SITE_URL: "https://bengkelbunul.co.id",
    }),
    {
      rules: {
        userAgent: "*",
        allow: "/",
      },
      sitemap: "https://bengkelbunul.co.id/sitemap.xml",
    }
  );
});
