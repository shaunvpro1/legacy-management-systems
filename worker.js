export default {
  async fetch(request, env) {
    // With html_handling set to "none", the root URL must be mapped
    // explicitly to the homepage asset.
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/index.html";
    }

    // Let Cloudflare Static Assets serve the file with its native
    // content type, encoding, cache and status headers unchanged.
    return env.ASSETS.fetch(new Request(url, request));
  }
};
