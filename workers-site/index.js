addEventListener("fetch", event => {
  event.respondWith(handleEvent(event));
});

async function handleEvent(event) {
  // Serve static assets uploaded by Wrangler (Workers Sites)
  // Uses the community kv-asset-handler which Wrangler uploads assets for.
  try {
    const { getAssetFromKV } = await import('@cloudflare/kv-asset-handler');
    // `getAssetFromKV` expects the event and optional options.
    return await getAssetFromKV(event);
  } catch (err) {
    // If there's an error (asset not found), return a fallback or 404.
    return new Response('Not Found', { status: 404 });
  }
}
