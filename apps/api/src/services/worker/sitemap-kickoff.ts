import psl from "psl";

export function getKickoffSitemapUrls(
  url: string,
  robotsSitemaps: string[],
): string[] {
  if (url.endsWith(".xml") || url.endsWith(".xml.gz")) {
    return [url];
  }

  const urlObj = new URL(url);
  const urlWithSitemap = new URL(urlObj.href);
  urlWithSitemap.pathname =
    urlWithSitemap.pathname +
    (urlObj.pathname.endsWith("/") ? "" : "/") +
    "sitemap.xml";
  urlWithSitemap.search = "";
  urlWithSitemap.hash = "";

  const urlRootSitemap = new URL("/sitemap.xml", urlObj.href);
  urlRootSitemap.hostname = psl.parse(urlObj.hostname).domain;

  return [
    ...robotsSitemaps,
    urlWithSitemap.href,
    new URL("/sitemap.xml", urlObj.href).href,
    urlRootSitemap.href,
  ];
}
