import { describe, expect, it } from "vitest";
import { featureFlagsFrom, filterNavLinks } from "./feature-flags";

describe("featureFlagsFrom", () => {
  it("defaults all flags to enabled", () => {
    expect(featureFlagsFrom(null)).toEqual({
      hero: true,
      work: true,
      experience: true,
      writing: true,
      contact: true,
      archive: true,
    });
  });

  it("respects explicit false values", () => {
    expect(
      featureFlagsFrom({
        homeSections: { work: false, contact: false },
        siteFeatures: { archive: false },
      })
    ).toMatchObject({
      hero: true,
      work: false,
      contact: false,
      archive: false,
    });
  });
});

describe("filterNavLinks", () => {
  it("removes links to disabled homepage sections", () => {
    const flags = featureFlagsFrom({
      homeSections: { work: false, experience: false, contact: false },
    });
    expect(
      filterNavLinks(
        [
          { label: "Work", href: "/#work" },
          { label: "Experience", href: "/#experience" },
          { label: "Writing", href: "/blog" },
          { label: "Contact", href: "/#contact" },
        ],
        flags
      )
    ).toEqual([{ label: "Writing", href: "/blog" }]);
  });
});
