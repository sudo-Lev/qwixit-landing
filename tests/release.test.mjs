import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { latestReleaseFromAppcast } from "../lib/release.ts";

const { privateKey, publicKey } = generateKeyPairSync("ed25519");
const testPublicKey = publicKey
  .export({ format: "der", type: "spki" })
  .subarray(-32)
  .toString("base64");
const signature = sign(null, Buffer.from("test"), privateKey).toString("base64");
const item = (version, build, options = {}) =>
  `<item><sparkle:version>${build}</sparkle:version><sparkle:shortVersionString>${version}</sparkle:shortVersionString><sparkle:minimumSystemVersion>13.0</sparkle:minimumSystemVersion>${options.channel ?? ""}<enclosure url="${options.url ?? `https://www.hotkeygo.app/updates/hotkeygo-${version}-branded.dmg`}" length="${options.length ?? 4}" sparkle:edSignature="${signature}" /></item>`;
const feed = (...items) =>
  `<rss xmlns:sparkle="http://www.andymatuschak.org/xml-namespaces/sparkle"><channel>${items.join("")}</channel></rss>`;

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), "hotkeygo-release-test-"));
  mkdirSync(join(root, "updates"));
  try {
    run(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("selects the highest stable build regardless of feed order", () =>
  fixture((root) => {
    writeFileSync(join(root, "updates", "hotkeygo-1.10-branded.dmg"), "test");
    const xml = feed(
      item("1.9", 9, { url: "https://www.hotkeygo.app/updates/hotkeygo-1.9.zip" }),
      item("1.10", 10),
      item("2.0", 11, { channel: "<sparkle:channel>beta</sparkle:channel>" }),
    );
    assert.deepEqual(latestReleaseFromAppcast(xml, root, testPublicKey), {
      version: "1.10",
      minimumSystemVersion: "13.0",
      build: 10,
      downloadPath: "/updates/hotkeygo-1.10-branded.dmg",
    });
  }));

test("fails instead of offering an older release when the latest archive is missing or incomplete", () =>
  fixture((root) => {
    const xml = feed(item("1.1", 3), item("1.2", 4));
    assert.throws(() => latestReleaseFromAppcast(xml, root, testPublicKey));
    writeFileSync(join(root, "updates", "hotkeygo-1.2-branded.dmg"), "bad");
    assert.throws(() => latestReleaseFromAppcast(xml, root, testPublicKey), /size/);
  }));

test("rejects unsafe URLs and duplicate stable build numbers", () =>
  fixture((root) => {
    assert.throws(
      () =>
        latestReleaseFromAppcast(
          feed(item("1.2", 4, { url: "https://example.com/updates/hotkeygo-1.2-branded.dmg" })),
          root,
          testPublicKey,
        ),
      /archive/,
    );
    assert.throws(
      () => latestReleaseFromAppcast(feed(item("1.2", 4), item("1.3", 4)), root, testPublicKey),
      /unique/,
    );
  }));

test("does not mistake release-note XML for an update item", () =>
  fixture((root) => {
    writeFileSync(join(root, "updates", "hotkeygo-1.2-branded.dmg"), "test");
    const xml = feed(`<![CDATA[<item>not an update</item>]]>${item("1.2", 4)}`);
    assert.equal(latestReleaseFromAppcast(xml, root, testPublicKey).version, "1.2");
  }));

test("rejects an archive with a mismatched Sparkle signature", () =>
  fixture((root) => {
    writeFileSync(join(root, "updates", "hotkeygo-1.2-branded.dmg"), "oops");
    assert.throws(
      () => latestReleaseFromAppcast(feed(item("1.2", 4)), root, testPublicKey),
      /signature/,
    );
  }));

test("ignores delta archives and selects the full signed DMG", () =>
  fixture((root) => {
    writeFileSync(join(root, "updates", "hotkeygo-1.2-branded.dmg"), "test");
    const delta = `<sparkle:deltas><enclosure url="https://www.hotkeygo.app/updates/patch.delta" length="2" /></sparkle:deltas>`;
    const release = item("1.2", 4).replace("</item>", `${delta}</item>`);
    assert.equal(
      latestReleaseFromAppcast(feed(release), root, testPublicKey).downloadPath,
      "/updates/hotkeygo-1.2-branded.dmg",
    );
  }));

test("rejects a newest release that only provides a ZIP", () =>
  fixture((root) => {
    writeFileSync(join(root, "updates", "hotkeygo-1.3.zip"), "test");
    assert.throws(
      () =>
        latestReleaseFromAppcast(
          feed(item("1.3", 5, { url: "https://www.hotkeygo.app/updates/hotkeygo-1.3.zip" })),
          root,
          testPublicKey,
        ),
      /branded DMG/,
    );
  }));
