import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Fortis support page", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Fortis Support<\/title>/i);
  assert.match(html, /Strength, structured/);
  assert.match(html, /Fortis Pro purchases/);
  assert.match(html, /Apple processes optional Fortis Pro purchases/);
  assert.match(html, /Restore Fortis Pro from the Pro screen/);
});

test("renders the current StoreKit privacy disclosure", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Privacy Policy \\| Fortis<\/title>/i);
  assert.match(html, /monthly and annual subscriptions/);
  assert.match(html, /one-time lifetime purchase/);
  assert.match(html, /we do not receive your Apple ID, payment details, or billing address/);
  assert.match(html, /does not send purchase information to a Fortis server/);
});
