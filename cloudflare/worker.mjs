export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    if (url.pathname === "/_next/image") {
      const image = url.searchParams.get("url");
      if (!image || !image.startsWith("/images/")) {
        return new Response("Not found", { status: 404 });
      }
      url.pathname = image;
      url.search = "";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return new Response("Not found", { status: 404 });
  }
};
