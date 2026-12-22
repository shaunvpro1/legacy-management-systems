export default {
  async fetch(request, env) {
    const incoming = new URL(request.url);

    // Normalize trailing slashes without regex so this file remains
    // compatible with the Cloudflare Worker build parser.
    let path = incoming.pathname;
    while (path.length > 1 && path.endsWith("/")) {
      path = path.slice(0, -1);
    }

    // Resolve clean URLs and explicit HTML URLs to the same static assets.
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
    if (assetPath) {
      incoming.pathname = assetPath;
    }

    const assetRequest = new Request(incoming.toString(), request);
    const response = await env.ASSETS.fetch(assetRequest);

    if (response.status === 404 && assetPath) {
      return new Response(
        "LEGACY page asset not found: " + assetPath + ". Check the deployed static asset bundle.",
        {
          status: 404,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store"
          }
        }
      );
    }

    return response;
  }
};
