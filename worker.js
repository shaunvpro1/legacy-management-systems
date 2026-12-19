export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const pathname = new URL(request.url).pathname;

    if (pathname === "/" || pathname.endsWith(".html")) {
      const headers = new Headers(response.headers);

      // The Worker is rebuilding the response body. Remove transport headers
      // that may no longer describe the body after it passes through the Worker.
      headers.delete("Content-Encoding");
      headers.delete("Content-Length");
      headers.set("Content-Type", "text/html; charset=utf-8");

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
      });
    }

    return response;
  }
};
