import test from "node:test";
import assert from "node:assert/strict";
import { getRobotsConfig, isIndexingAllowed } from "../src/lib/site.ts";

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
      rules: {
        userAgent: "*",
        allow: "/",
      },
      sitemap: "https://bengkelbunul.co.id/sitemap.xml",
    }
  );
});
