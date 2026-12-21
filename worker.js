export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Map clean page URLs to the matching HTML assets.
    // Query strings are retained, so /industry?industry=construction works.
    const cleanPath = url.pathname.length > 1
      ? url.pathname.replace(/\/$/, "")
      : url.pathname;

    const routes = {
      "/": "/index.html",
      "/operational": "/operational.html",
      "/keystone": "/keystone.html",
      "/industry": "/industry.html",
      "/onsite-teams": "/onsite-teams.html"
    };

    const assetPath = routes[cleanPath];
    if (assetPath) {
      url.pathname = assetPath;
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  }
};
