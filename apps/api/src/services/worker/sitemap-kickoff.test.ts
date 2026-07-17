import { describe, expect, it } from "vitest";
import { getKickoffSitemapUrls } from "./sitemap-kickoff";

describe("getKickoffSitemapUrls", () => {
  it("uses sitemap declarations and conventional locations for a redirect target", () => {
    expect(
      getKickoffSitemapUrls("https://www.example.org/docs?lang=en#top", [
        "https://www.example.org/sitemaps/main.xml",
      ]),
    ).toEqual([
      "https://www.example.org/sitemaps/main.xml",
      "https://www.example.org/docs/sitemap.xml",
      "https://www.example.org/sitemap.xml",
      "https://example.org/sitemap.xml",
    ]);
  });

  it("uses a sitemap URL directly", () => {
    expect(
      getKickoffSitemapUrls("https://www.example.org/sitemap.xml", []),
    ).toEqual(["https://www.example.org/sitemap.xml"]);
  });
});
