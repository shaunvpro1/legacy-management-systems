export default {
  async fetch(request, env) {
    const incoming = new URL(request.url);
    const path = incoming.pathname.replace(/\\/+$/, "") || "/";

    // Resolve both clean URLs and explicit HTML URLs to the same assets.
    const routes = {
      "/": "/index.html",
      "/index.html": "/index.html",
      "/operational": "/operational.html",
      "/operational.html": "/operational.html",
      "/keystone": "/keystone.html",
      "/keystone.html": "/keystone.html",
      "/industry": "/industry.html",
      "/industry.html": "/industry.html",
      "/onsite-teams": "/onsite-teams.html",
      "/onsite-teams.html": "/onsite-teams.html"
    };

    const assetPath = routes[path];
    if (assetPath) incoming.pathname = assetPath;

    // Preserve the original method, headers and query string while changing
    // only the asset pathname for mapped page requests.
    const assetRequest = new Request(incoming.toString(), {
      method: request.method,
      headers: request.headers,
      redirect: request.redirect
    });

    const response = await env.ASSETS.fetch(assetRequest);

    // Return a clear diagnostic response rather than a silent blank page
    // if a requested page asset is missing from the deployed bundle.
    if (response.status === 404 && assetPath) {
      return new Response(
        `LEGACY page asset not found: ${assetPath}. Check the deployed static asset bundle.`,
        {
          status: 404,
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
        }
      );
    }

    return response;
  }
};
