import { describe, it, expect } from "vitest";
import { youtubeId, youtubeThumbnail } from "../youtube";

describe("youtubeId", () => {
  it("extracts from watch URLs", () => {
    expect(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });
  it("extracts from youtu.be short URLs", () => {
    expect(youtubeId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });
  it("extracts from embed URLs", () => {
    expect(youtubeId("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
  });
  it("returns null for non-YouTube URLs (Vimeo etc. not allowed in v1)", () => {
    expect(youtubeId("https://vimeo.com/123456789")).toBeNull();
    expect(youtubeId("https://example.com/video")).toBeNull();
    expect(youtubeId("not a url")).toBeNull();
  });
});

describe("youtubeThumbnail", () => {
  it("gives the high-quality still on the CSP-allowed host", () => {
    expect(youtubeThumbnail("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
  });
  it("takes the first link that is a YouTube video", () => {
    expect(youtubeThumbnail(null, "https://vimeo.com/1", "https://youtu.be/dQw4w9WgXcQ")).toBe("https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
  });
  it("returns null when no link is a YouTube video", () => {
    expect(youtubeThumbnail(undefined, "", "https://vimeo.com/1")).toBeNull();
  });
});
