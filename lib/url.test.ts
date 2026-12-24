import { describe, expect, it } from "vitest";
import { safeEmail, safeExternalUrl, safeHref, safeMetadataUrl } from "./url";

describe("safeHref", () => {
  it("allows relative paths, hashes, https and mailto", () => {
    expect(safeHref("/blog")).toBe("/blog");
    expect(safeHref("#work")).toBe("#work");
    expect(safeHref("https://example.com")).toBe("https://example.com");
    expect(safeHref("mailto:hello@example.com")).toBe(
      "mailto:hello@example.com"
    );
  });

  it("rejects protocol-relative and executable URLs", () => {
    expect(safeHref("//example.com")).toBeNull();
    expect(safeHref("javascript:alert(1)")).toBeNull();
    expect(safeHref("data:text/html,test")).toBeNull();
    expect(safeHref("http://example.com")).toBeNull();
  });
});

describe("safeExternalUrl", () => {
  it("only accepts https URLs", () => {
    expect(safeExternalUrl("https://example.com/path")).toBe(
      "https://example.com/path"
    );
    expect(safeExternalUrl("/relative")).toBeNull();
    expect(safeExternalUrl("mailto:hello@example.com")).toBeNull();
    expect(safeExternalUrl("javascript:alert(1)")).toBeNull();
  });
});

describe("safeMetadataUrl", () => {
  it("accepts paths and https URLs", () => {
    expect(safeMetadataUrl("/blog")).toBe("/blog");
    expect(safeMetadataUrl("https://example.com/blog")).toBe(
      "https://example.com/blog"
    );
    expect(safeMetadataUrl("//example.com")).toBeNull();
  });
});

describe("safeEmail", () => {
  it("validates simple email addresses", () => {
    expect(safeEmail("hello@example.com")).toBe("hello@example.com");
    expect(safeEmail("not-an-email")).toBeNull();
  });
});
