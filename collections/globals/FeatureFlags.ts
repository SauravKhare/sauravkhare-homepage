import { GlobalConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const FeatureFlags: GlobalConfig = {
  slug: "feature-flags",
  label: "Feature Flags",
  admin: {
    group: "Settings",
    description: "Show or hide public sections without deleting their content.",
  },
  access: {
    read: publicRead,
    update: isAuthenticated,
  },
  hooks: {
    afterChange: [
      async () => {
        invalidateContent();
      },
    ],
  },
  fields: [
    {
      name: "homeSections",
      type: "group",
      label: "Homepage sections",
      fields: [
        {
          name: "hero",
          type: "checkbox",
          label: "Hero",
          defaultValue: true,
        },
        {
          name: "work",
          type: "checkbox",
          label: "Selected work",
          defaultValue: true,
        },
        {
          name: "experience",
          type: "checkbox",
          label: "Experience",
          defaultValue: true,
        },
        {
          name: "writing",
          type: "checkbox",
          label: "Writing",
          defaultValue: true,
        },
        {
          name: "contact",
          type: "checkbox",
          label: "Contact",
          defaultValue: true,
        },
      ],
    },
    {
      name: "siteFeatures",
      type: "group",
      label: "Site features",
      fields: [
        {
          name: "archive",
          type: "checkbox",
          label: "Archive button and overlay",
          defaultValue: true,
        },
      ],
    },
  ],
};
