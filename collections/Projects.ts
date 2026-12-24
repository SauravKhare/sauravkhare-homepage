import { CollectionConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: {
    singular: "Project",
    plural: "Projects",
  },
  admin: {
    group: "Content",
    description: "Projects shown in the Selected Work list on the homepage.",
    useAsTitle: "projectName",
    defaultColumns: ["projectName", "year", "order", "updatedAt"],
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
      name: "projectName",
      label: "Project name",
      type: "text",
      required: true,
    },
    {
      name: "description",
      label: "Description",
      type: "text",
      required: true,
    },
    {
      name: "projectLink",
      label: "Project link",
      type: "text",
      required: true,
    },
    {
      name: "technologies",
      label: "Technologies",
      type: "relationship",
      relationTo: "technologies",
      hasMany: true,
      admin: {
        description: "Technologies used by this project.",
      },
    },
    {
      name: "screenshot",
      type: "upload",
      relationTo: "media",
      label: "Project Screenshot",
    },
    {
      name: "year",
      type: "text",
      label: "Year",
      admin: {
        description: "Shown beside the project, e.g. 2025.",
      },
    },
    {
      name: "order",
      type: "number",
      required: true,
      defaultValue: 0,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first.",
      },
    },
  ],
};
