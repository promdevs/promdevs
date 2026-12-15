import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { managedImagePreviewUrl } from "../src/image-preview.js";

const key = "images/projects/905e38da-0ac3-4b41-9e62-43b559b60f69.png";
const url = `https://media.promdevs.com/${key}`;

test("managed uploads use a same-origin preview and match the Nginx allowlist", () => {
  const template = readFileSync(
    new URL("../../../deploy/admin.nginx.conf.template", import.meta.url),
    "utf8",
  );
  const locationPattern = template.match(
    /location ~ "(\^\/media-preview\/[^"]+)"/,
  )?.[1];
  assert.ok(locationPattern);
  const allowlist = new RegExp(locationPattern);
  for (const scope of ["projects", "clients", "reviews", "skills"]) {
    for (const format of ["jpg", "png", "webp"]) {
      const path = key.replace("projects", scope).replace("png", format);
      const preview = managedImagePreviewUrl(`https://media.promdevs.com/${path}`);
      assert.equal(preview, `/media-preview/${path}`);
      assert.equal(allowlist.exec(preview)?.groups?.preview_key, path);
    }
  }
  assert.equal(allowlist.test("/media-preview/images/projects/cover.svg"), false);
});

test("external images and non-managed URLs keep their original source", () => {
  for (const source of [
    url.replace("https:", "http:"),
    url.replace("media.promdevs.com", "media.promdevs.com.example.org"),
    url.replace("media.promdevs.com", "media.promdevs.com:444"),
    url.replace("media.promdevs.com", "user:pass@media.promdevs.com"),
    `${url}?token=private`,
    `${url}#fragment`,
    url.replace(".png", ".svg"),
    url.replace("projects", "other"),
    "/logo.png",
    "not yet a URL",
  ]) {
    assert.equal(managedImagePreviewUrl(source), source);
  }
});
