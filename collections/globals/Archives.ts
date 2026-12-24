import { GlobalConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Archives: GlobalConfig = {
  slug: "archives",
  label: "Archive",
  admin: {
    group: "Pages",
    description: "Past versions of the site shown in the archive overlay.",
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
      type: "tabs",
      tabs: [
        {
          label: "Iterations",
          fields: [
            {
              name: "records",
              type: "array",
              label: "Past Iterations",
              labels: {
                singular: "Iteration",
                plural: "Iterations",
              },
              fields: [
                {
                  name: "index",
                  type: "text",
                  required: true,
                  label: "Index Numeral (e.g., I, II, III, IV)",
                },
                {
                  name: "label",
                  type: "text",
                  required: true,
                  label: "Label (e.g., V1)",
                },
                {
                  name: "year",
                  type: "text",
                  required: true,
                  label: "Year (e.g., 2024 - 2026)",
                },
                {
                  name: "description",
                  type: "text",
                  required: true,
                  label: "Description",
                },
                {
                  name: "url",
                  type: "text",
                  required: true,
                  label: "URL (e.g., https://v1.sauravkhare.com)",
                },
                {
                  name: "screenshot",
                  type: "upload",
                  relationTo: "media",
                  label: "Screenshot",
                  admin: {
                    description:
                      "An above-the-fold capture of this version. It fills a 4:3 frame from the top. Leave empty to hide the preview.",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "Overlay Copy",
          fields: [
            {
              name: "eyebrow",
              type: "text",
              label: "Eyebrow Text",
              admin: {
                description:
                  "Small text above the heading. Leave blank to use the default.",
              },
            },
            {
              name: "heading",
              type: "text",
              label: "Heading",
              admin: {
                description: "Main title. Leave blank to use the default.",
              },
            },
            {
              name: "description",
              type: "text",
              label: "Description",
              admin: {
                description:
                  "Body copy below the heading. Leave blank to hide.",
              },
            },
            {
              name: "helperText",
              type: "text",
              label: "Helper Text",
              defaultValue: "pick a year — they're frozen in there →",
              admin: {
                description:
                  "Small note beside the list on wide screens. Leave blank to hide.",
              },
            },
            {
              name: "footer",
              type: "text",
              label: "Footer Text",
              admin: {
                description: "Small note at the bottom. Leave blank to hide.",
              },
            },
          ],
        },
      ],
    },
  ],
};
