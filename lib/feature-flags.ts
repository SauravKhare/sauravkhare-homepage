export type FeatureLink = { label: string; href: string };

export type FeatureFlagsView = {
  hero: boolean;
  work: boolean;
  experience: boolean;
  writing: boolean;
  contact: boolean;
  archive: boolean;
};

type FeatureFlagsInput =
  | {
      homeSections?: {
        hero?: boolean | null;
        work?: boolean | null;
        experience?: boolean | null;
        writing?: boolean | null;
        contact?: boolean | null;
      } | null;
      siteFeatures?: {
        archive?: boolean | null;
      } | null;
    }
  | null
  | undefined;

export function featureFlagsFrom(flags: FeatureFlagsInput): FeatureFlagsView {
  return {
    hero: flags?.homeSections?.hero !== false,
    work: flags?.homeSections?.work !== false,
    experience: flags?.homeSections?.experience !== false,
    writing: flags?.homeSections?.writing !== false,
    contact: flags?.homeSections?.contact !== false,
    archive: flags?.siteFeatures?.archive !== false,
  };
}

export function filterNavLinks<T extends FeatureLink>(
  links: T[],
  flags: FeatureFlagsView
): T[] {
  return links.filter((link) => {
    const [path, hash] = link.href.split("#");
    if (!hash || (path && path !== "/")) return true;

    switch (hash) {
      case "hero":
      case "top":
        return flags.hero;
      case "work":
        return flags.work;
      case "experience":
        return flags.experience;
      case "writing":
        return flags.writing;
      case "contact":
        return flags.contact;
      default:
        return true;
    }
  });
}
