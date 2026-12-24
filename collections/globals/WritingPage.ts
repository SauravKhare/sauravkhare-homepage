import { GlobalConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const WritingPage: GlobalConfig = {
  slug: "writing-page",
  label: "Writing Page",
  admin: {
    group: "Pages",
    description: "Heading and introduction for the Writing index.",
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
      name: "eyebrow",
      type: "text",
      label: "Eyebrow",
      defaultValue: "Writing",
    },
    {
      name: "heading",
      type: "text",
      label: "Heading",
      defaultValue: "Notes on interfaces, mostly.",
    },
    {
      name: "intro",
      type: "textarea",
      label: "Introduction",
      defaultValue:
        "Essays, notebooks and fragments from the space between interface design and engineering.",
    },
    {
      type: "collapsible",
      label: "Fallback media",
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: "fallbackCover",
          type: "upload",
          relationTo: "media",
          label: "Fallback cover image",
          admin: {
            description: "Used when a note has no cover image.",
          },
        },
        {
          name: "fallbackCoverAlt",
          type: "text",
          label: "Fallback cover alt text",
        },
        {
          name: "ogImage",
          type: "upload",
          relationTo: "media",
          label: "Default social image",
          admin: {
            description:
              "Used for social sharing when a note has no social image.",
          },
        },
      ],
    },
  ],
};
