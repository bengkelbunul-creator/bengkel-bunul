import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSiteJsonLdGraph } from "../src/lib/json-ld.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const SITE_URL = "https://bengkelbunul.co.id";
const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/place/Bengkel+Bunul/@-7.9699185,112.6487897,21z/data=!4m6!3m5!1s0x2dd62848ba24049d:0x93c94e566ed051de!8m2!3d-7.969837!4d112.6488197!16s%2Fg%2F11c7vz_xv8";

const FORBIDDEN_TYPES = new Set([
  "FAQPage",
  "AggregateRating",
  "Review",
  "HowTo",
  "SearchAction",
]);

function readJson<T>(relativePath: string): T {
  const fullPath = path.join(repoRoot, relativePath);
  return JSON.parse(fs.readFileSync(fullPath, "utf8")) as T;
}

type JsonNode = Record<string, unknown>;

function collectSchemaTypes(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    for (const item of value) collectSchemaTypes(item, found);
    return found;
  }
  if (value && typeof value === "object") {
    const record = value as JsonNode;
    const rawType = record["@type"];
    if (typeof rawType === "string") {
      found.push(rawType);
    } else if (Array.isArray(rawType)) {
      for (const entry of rawType) {
        if (typeof entry === "string") found.push(entry);
      }
    }
    for (const nested of Object.values(record)) {
      collectSchemaTypes(nested, found);
    }
  }
  return found;
}

function loadFixtures() {
  const services = readJson<
    Array<{ id: string; title: string; description: string; category: string }>
  >("src/data/services.json");
  const videos = readJson<
    Array<{
      id: string;
      title: string;
      description: string;
      platform: string;
      platformUrl: string;
      thumbnail?: string;
      uploadDate?: string;
    }>
  >("src/data/videos.json");
  return { services, videos };
}

test("buildSiteJsonLdGraph emits valid @graph with AutoRepair, WebSite, and 9 Service offers", () => {
  const { services, videos } = loadFixtures();
  const graph = buildSiteJsonLdGraph({
    siteUrl: SITE_URL,
    googleMapsPlaceUrl: GOOGLE_MAPS_PLACE_URL,
    services,
    videos,
  });

  assert.equal(graph["@context"], "https://schema.org");
  assert.ok(Array.isArray(graph["@graph"]));

  const nodes = graph["@graph"] as JsonNode[];
  const autoRepair = nodes.find((node) => node["@type"] === "AutoRepair");
  assert.ok(autoRepair, "Expected AutoRepair node in @graph");

  assert.equal(autoRepair["@id"], `${SITE_URL}/#autorepair`);
  assert.equal(autoRepair.name, "Bengkel Mobil Bunul");
  assert.equal(autoRepair.foundingDate, "2016");
  assert.equal(autoRepair.url, SITE_URL);
  assert.equal(autoRepair.image, `${SITE_URL}/images/hero/hero-workshop.webp`);
  assert.equal(autoRepair.logo, `${SITE_URL}/images/logo-bengkel-bunul.png`);
  assert.equal(autoRepair.priceRange, "$$");

  // Primary booking telephone stays 0851-0020-7777 (E.164).
  assert.equal(autoRepair.telephone, "+6285100207777");

  // Secondary marketing phone appears strictly inside contactPoint.
  const contactPoints = autoRepair.contactPoint as JsonNode[];
  assert.ok(Array.isArray(contactPoints));
  assert.equal(contactPoints.length, 1);
  assert.deepEqual(contactPoints[0], {
    "@type": "ContactPoint",
    telephone: "+6285109450777",
    contactType: "marketing",
    areaServed: "ID",
    availableLanguage: "id",
  });

  // Clean canonical Maps URL without tracking params.
  assert.equal(autoRepair.hasMap, GOOGLE_MAPS_PLACE_URL);
  const parsedMap = new URL(String(autoRepair.hasMap));
  assert.notEqual(parsedMap.host, "maps.app.goo.gl");
  assert.equal(parsedMap.searchParams.has("entry"), false);
  assert.equal(parsedMap.searchParams.has("g_ep"), false);
  assert.equal(parsedMap.searchParams.has("skid"), false);

  // Verified Workshop coordinates.
  assert.deepEqual(autoRepair.geo, {
    "@type": "GeoCoordinates",
    latitude: -7.969837,
    longitude: 112.6488197,
  });

  // Official sameAs includes Google Maps Place URL and all three social channels.
  assert.deepEqual(autoRepair.sameAs, [
    GOOGLE_MAPS_PLACE_URL,
    "https://www.tiktok.com/@bengkelmobilbunul",
    "https://www.instagram.com/bengkelmobilbunul",
    "https://www.youtube.com/@bengkelbunul",
  ]);

  // OfferCatalog lists all 9 Layanan Spesialis as Service entries.
  const catalog = autoRepair.hasOfferCatalog as JsonNode;
  assert.ok(catalog, "Expected hasOfferCatalog on AutoRepair");
  assert.equal(catalog["@type"], "OfferCatalog");
  assert.equal(catalog.name, "Katalog Layanan Spesialis");

  const offers = catalog.itemListElement as JsonNode[];
  assert.ok(Array.isArray(offers));
  assert.equal(offers.length, 9);

  for (const offer of offers) {
    assert.equal(offer["@type"], "Offer");
    const service = offer.itemOffered as JsonNode;
    assert.equal(service["@type"], "Service");
    assert.ok(typeof service.name === "string" && service.name.length > 0);
    assert.ok(
      typeof service.description === "string" && service.description.length > 0
    );
    assert.ok(
      typeof service.serviceType === "string" && service.serviceType.length > 0
    );
    assert.deepEqual(service.provider, { "@id": `${SITE_URL}/#autorepair` });
  }

  // WebSite node linked to AutoRepair publisher with no SearchAction / potentialAction.
  const webSite = nodes.find((node) => node["@type"] === "WebSite");
  assert.ok(webSite, "Expected WebSite node in @graph");
  assert.deepEqual(webSite, {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Bengkel Mobil Bunul",
    inLanguage: "id-ID",
    publisher: { "@id": `${SITE_URL}/#autorepair` },
  });
  assert.equal("potentialAction" in webSite, false);
});

test("buildSiteJsonLdGraph emits exactly 2 verified YouTube Shorts VideoObject nodes and omits TikTok", () => {
  const { services, videos } = loadFixtures();
  const graph = buildSiteJsonLdGraph({
    siteUrl: SITE_URL,
    googleMapsPlaceUrl: GOOGLE_MAPS_PLACE_URL,
    services,
    videos,
  });

  const nodes = graph["@graph"] as JsonNode[];
  const videoNodes = nodes.filter((node) => node["@type"] === "VideoObject");
  assert.equal(videoNodes.length, 2);

  const expectedVideos = [
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-vid-5`,
      name: "Tips Gampang Cek Kondisi Radiator dari Rumah",
      description:
        "Panduan pemeriksaan awal sistem pendingin dan radiator agar terhindar dari overheat.",
      thumbnailUrl: "https://i.ytimg.com/vi/PFfrzpCfef0/oar2.jpg",
      uploadDate: "2026-10-23T22:23:23-07:00",
      contentUrl: "https://www.youtube.com/shorts/PFfrzpCfef0",
      embedUrl: "https://www.youtube.com/embed/PFfrzpCfef0",
      publisher: { "@id": `${SITE_URL}/#autorepair` },
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-vid-6`,
      name: "Servis AC Mobil di Bengkel Mobil Bunul",
      description:
        "Perawatan dan pengecekan sistem AC mobil agar kabin kembali sejuk optimal.",
      thumbnailUrl: "https://i.ytimg.com/vi/eFkGuWFy_ns/oar2.jpg",
      uploadDate: "2026-07-21T00:01:31-07:00",
      contentUrl: "https://www.youtube.com/shorts/eFkGuWFy_ns",
      embedUrl: "https://www.youtube.com/embed/eFkGuWFy_ns",
      publisher: { "@id": `${SITE_URL}/#autorepair` },
    },
  ];

  assert.deepEqual(videoNodes, expectedVideos);

  for (const node of videoNodes) {
    assert.equal(String(node.contentUrl).includes("tiktok.com"), false);
  }
});

test("videos.json sets uploadDate only on the two verified YouTube Shorts", () => {
  const { videos } = loadFixtures();
  const withUploadDate = videos.filter((video) => Boolean(video.uploadDate));

  assert.deepEqual(
    withUploadDate.map((video) => ({
      id: video.id,
      uploadDate: video.uploadDate,
    })),
    [
      { id: "vid-5", uploadDate: "2026-10-23T22:23:23-07:00" },
      { id: "vid-6", uploadDate: "2026-07-21T00:01:31-07:00" },
    ]
  );

  for (const tiktok of videos.filter((video) =>
    video.platformUrl.includes("tiktok.com")
  )) {
    assert.equal("uploadDate" in tiktok, false);
  }
});

test("buildSiteJsonLdGraph contains zero forbidden schema types anywhere in the graph", () => {
  const { services, videos } = loadFixtures();
  const graph = buildSiteJsonLdGraph({
    siteUrl: SITE_URL,
    googleMapsPlaceUrl: GOOGLE_MAPS_PLACE_URL,
    services,
    videos,
  });

  const allTypes = collectSchemaTypes(graph);
  const violations = allTypes.filter((type) => FORBIDDEN_TYPES.has(type));
  assert.deepEqual(violations, []);

  // Ensure JSON serializability and absence of forbidden keys like potentialAction.
  const serialized = JSON.stringify(graph);
  assert.equal(serialized.includes('"potentialAction"'), false);
  assert.equal(serialized.includes('"aggregateRating"'), false);
  assert.equal(serialized.includes("tiktok.com/@bengkelmobilbunul/video/"), false);
});
