import { describe, expect, it } from "vitest";
import { normalizeTextColor, textColorForStyle } from "./rich-text";

describe("normalizeTextColor", () => {
  it("accepts safe CSS colour formats", () => {
    expect(normalizeTextColor("#fff")).toBe("#fff");
    expect(normalizeTextColor("#4338ca")).toBe("#4338ca");
    expect(normalizeTextColor("rgb(10, 20, 30)")).toBe("rgb(10, 20, 30)");
    expect(normalizeTextColor("hsl(200, 50%, 40%)")).toBe("hsl(200, 50%, 40%)");
  });

  it("rejects extra declarations and non-colour values", () => {
    expect(normalizeTextColor("#fff; background: url(evil)")).toBeNull();
    expect(normalizeTextColor("url(javascript:alert(1))")).toBeNull();
    expect(normalizeTextColor("red")).toBeNull();
  });
});

describe("textColorForStyle", () => {
  it("maps legacy state colours", () => {
    expect(textColorForStyle("", { color: "indigo" })).toBe("#4338ca");
    expect(textColorForStyle("", { color: "unknown" })).toBeNull();
  });
});
