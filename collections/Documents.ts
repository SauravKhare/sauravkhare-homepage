import { CollectionConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Documents: CollectionConfig = {
  slug: "documents",
  labels: {
    singular: "Document",
    plural: "Documents",
  },
  admin: {
    group: "Media",
    description: "Downloadable files such as the résumé PDF.",
    useAsTitle: "Name",
    defaultColumns: ["Name", "filename", "updatedAt"],
  },
  upload: true,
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
      name: "Name",
      type: "text",
      required: true,
      label: "Document name",
    },
  ],
};
