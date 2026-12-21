export default {
  async fetch(request, env) {
    // Cloudflare serves existing static assets before this Worker.
    // Keep the Worker as a simple fallback for unmatched requests.
    return env.ASSETS.fetch(request);
  }
};
