import { CollectionConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Experiences: CollectionConfig = {
  slug: "experiences",
  labels: {
    singular: "Experience",
    plural: "Experiences",
  },
  admin: {
    group: "Content",
    description:
      "Roles shown in the homepage Experience list and on the résumé page.",
    useAsTitle: "companyName",
    defaultColumns: ["companyName", "position", "startingDate", "isCurrent"],
  },
  access: {
    read: publicRead,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  hooks: {
    afterChange: [
      async () => {
        invalidateContent();
      },
    ],
    afterDelete: [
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
          label: "Overview",
          fields: [
            {
              name: "companyName",
              type: "text",
              required: true,
              label: "Company name",
            },
            {
              name: "position",
              type: "text",
              required: true,
              label: "Position",
            },
            {
              type: "row",
              fields: [
                {
                  name: "startingDate",
                  type: "date",
                  required: true,
                  label: "Starting date",
                },
                {
                  name: "endingDate",
                  type: "date",
                  label: "Ending date",
                },
              ],
            },
            {
              name: "isCurrent",
              type: "checkbox",
              label: "Currently working here?",
            },
            {
              name: "description",
              type: "text",
              label: "Homepage summary",
              admin: {
                description:
                  "Short summary shown beside the role on the homepage.",
              },
            },
            {
              name: "location",
              type: "text",
              label: "Location",
              admin: {
                description: "Shown on the résumé page, e.g. 'India · Remote'.",
              },
            },
            {
              name: "link",
              type: "text",
              label: "Link",
              admin: {
                description: "Optional company or role URL.",
              },
            },
          ],
        },
        {
          label: "Résumé Details",
          fields: [
            {
              name: "highlights",
              type: "array",
              label: "Highlights",
              admin: {
                description:
                  "Bullet points for the résumé page. If left empty, the homepage summary is shown instead.",
              },
              fields: [
                {
                  name: "text",
                  type: "text",
                  required: true,
                },
              ],
            },
            {
              name: "technologies",
              type: "relationship",
              relationTo: "technologies",
              hasMany: true,
              label: "Technologies",
              admin: {
                description: "Shown below this role on the résumé page.",
              },
            },
          ],
        },
      ],
    },
  ],
};
