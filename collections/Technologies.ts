import { CollectionConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Technologies: CollectionConfig = {
  slug: "technologies",
  admin: {
    group: "Content",
    description:
      "Skills shown grouped on the résumé page and linked to experience entries.",
    useAsTitle: "technology",
    defaultColumns: ["technology", "group", "updatedAt"],
  },
  fields: [
    {
      name: "technology",
      type: "text",
      required: true,
      label: "Technology name",
    },
    {
      name: "group",
      type: "select",
      label: "Résumé group",
      options: [
        { label: "Languages", value: "Languages" },
        { label: "Frameworks", value: "Frameworks" },
        { label: "Styling", value: "Styling" },
        { label: "Design", value: "Design" },
        { label: "Tooling", value: "Tooling" },
        { label: "Data", value: "Data" },
      ],
      admin: {
        description:
          "Groups this skill on the résumé page. Ungrouped skills appear under Tools.",
      },
    },
  ],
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
};
