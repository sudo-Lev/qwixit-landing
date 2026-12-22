import { createPublicKey, verify } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const sparklePublicKey = "A2AOqr41a8pZW+E2iJ6b0/2AhAdJlDphxrk9awwBrBo=";

export type DownloadRelease = {
  version: string;
  minimumSystemVersion: string;
  build: number;
  downloadPath: string;
};

function element(item: string, name: string): string {
  const match = item.match(new RegExp(`<${name}\\s*>([^<]+)</${name}\\s*>`));
  if (!match?.[1]) throw new Error(`Missing ${name} in appcast`);
  return match[1].trim();
}

function attribute(tag: string, name: string): string {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(["'])(.*?)\\1`));
  if (!match?.[2]) throw new Error(`Missing ${name} in appcast enclosure`);
  return match[2];
}

export function latestReleaseFromAppcast(
  xml: string,
  publicDirectory: string,
  publicKey = sparklePublicKey,
): DownloadRelease {
  if (
    !/xmlns:sparkle\s*=\s*(["'])http:\/\/www\.andymatuschak\.org\/xml-namespaces\/sparkle\1/.test(
      xml,
    ) ||
    /<!DOCTYPE|<!ENTITY/i.test(xml)
  ) {
    throw new Error("Unsupported appcast format");
  }
  const withoutDescriptions = xml
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const items = [...withoutDescriptions.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item\s*>/g)];
  const releases = items.flatMap(([, body]) => {
    if (!body) throw new Error("Empty appcast item");
    if (/<sparkle:channel(?:\s|>)/.test(body)) return [];
    if (/<sparkle:minimumUpdateVersion(?:\s|>)/.test(body)) {
      throw new Error("Update-only appcast entries need a separate download policy");
    }
    const version = element(body, "sparkle:shortVersionString");
    const minimumSystemVersion = element(body, "sparkle:minimumSystemVersion");
    const buildString = element(body, "sparkle:version");
    const build = Number(buildString);
    if (
      !/^\d+(?:\.\d+){0,3}$/.test(version) ||
      !/^\d+(?:\.\d+){0,3}$/.test(minimumSystemVersion) ||
      !/^\d+$/.test(buildString) ||
      !Number.isSafeInteger(build) ||
      build < 1
    ) {
      throw new Error("Unsupported appcast version");
    }
    const fullItem = body.replace(/<sparkle:deltas(?:\s[^>]*)?>[\s\S]*?<\/sparkle:deltas\s*>/g, "");
    const enclosures = [...fullItem.matchAll(/<enclosure\s+([^>]*?)\s*\/?>/g)];
    if (enclosures.length !== 1 || !enclosures[0]?.[1])
      throw new Error("Expected one full update archive");
    const enclosure = enclosures[0][1];
    const url = new URL(attribute(enclosure, "url"));
    const lengthString = attribute(enclosure, "length");
    const length = Number(lengthString);
    const signature = attribute(enclosure, "sparkle:edSignature");
    if (
      url.protocol !== "https:" ||
      url.host !== "www.hotkeygo.app" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      !/^\/updates\/[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:zip|dmg)$/.test(url.pathname) ||
      !/^\d+$/.test(lengthString) ||
      !Number.isSafeInteger(length) ||
      length < 1 ||
      !/^[A-Za-z0-9+/]{86}==$/.test(signature)
    ) {
      throw new Error("Unsupported appcast archive");
    }
    return [
      { version, minimumSystemVersion, build, downloadPath: url.pathname, length, signature },
    ];
  });
  releases.sort((a, b) => b.build - a.build);
  const latest = releases[0];
  if (!latest || releases[1]?.build === latest.build)
    throw new Error("No unique stable release in appcast");
  if (!latest.downloadPath.endsWith(".dmg"))
    throw new Error("The latest Sparkle release must use a branded DMG");
  const archive = join(publicDirectory, latest.downloadPath);
  if (statSync(archive).size !== latest.length) {
    throw new Error("Latest appcast archive size does not match the published file");
  }
  const publicKeyBytes = Buffer.from(publicKey, "base64");
  if (publicKeyBytes.length !== 32) throw new Error("Invalid Sparkle public key");
  const key = createPublicKey({
    key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), publicKeyBytes]),
    format: "der",
    type: "spki",
  });
  if (!verify(null, readFileSync(archive), key, Buffer.from(latest.signature, "base64"))) {
    throw new Error("Latest appcast archive signature is invalid");
  }
  return {
    version: latest.version,
    minimumSystemVersion: latest.minimumSystemVersion,
    build: latest.build,
    downloadPath: latest.downloadPath,
  };
}

export function latestRelease(): DownloadRelease {
  const publicDirectory = join(process.cwd(), "public");
  return latestReleaseFromAppcast(
    readFileSync(join(publicDirectory, "updates", "appcast.xml"), "utf8"),
    publicDirectory,
  );
}
