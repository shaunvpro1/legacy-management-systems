export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Explicitly serve the homepage for the root URL.
    if (url.pathname === "/" || url.pathname === "") {
      url.pathname = "/index.html";
    }

    // All other paths (HTML pages, CSS, JS and images) are served
    // from the same static asset bundle.
    return env.ASSETS.fetch(new Request(url.toString(), request));
  }
};
