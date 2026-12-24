import { CollectionConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publishedOrAuthenticated } from "@/lib/access";
import { seoField } from "@/fields/SEO";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: {
    singular: "Note",
    plural: "Notes",
  },
  admin: {
    group: "Content",
    description:
      "Long-form notes shown on the homepage, Writing page and note pages.",
    useAsTitle: "title",
    defaultColumns: ["title", "kind", "publishedDate", "pinned", "_status"],
  },
  access: {
    read: publishedOrAuthenticated,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  versions: {
    drafts: true,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.title) {
          data.slug = slugify(data.title);
        }
        return data;
      },
    ],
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
      name: "title",
      type: "text",
      required: true,
      label: "Title",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      label: "Slug",
      admin: {
        description:
          "URL segment. Auto-generated from the title when left blank.",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      label: "Excerpt",
      admin: {
        description: "Short summary shown on cards and in the Writing list.",
      },
    },
    {
      name: "publishedDate",
      type: "date",
      required: true,
      label: "Published date",
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayOnly",
        },
      },
    },
    {
      name: "pinned",
      type: "checkbox",
      label: "Pinned / featured",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          "Feature this note at the top of the Writing list and homepage preview.",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Body",
          fields: [
            {
              name: "content",
              type: "richText",
              required: true,
              label: "Body",
            },
          ],
        },
        {
          label: "Presentation",
          fields: [
            {
              name: "kind",
              type: "select",
              required: true,
              defaultValue: "Essay",
              label: "Kind",
              options: [
                { label: "Essay", value: "Essay" },
                { label: "Notebook", value: "Notebook" },
                { label: "Field note", value: "Field note" },
              ],
            },
            {
              name: "readTime",
              type: "text",
              label: "Read time",
              admin: {
                description: "e.g., '12 min read'. Leave blank to hide.",
              },
            },
          ],
        },
        {
          label: "Media",
          fields: [
            {
              name: "coverImage",
              type: "upload",
              relationTo: "media",
              label: "Cover image",
              admin: {
                description:
                  "Used as a fallback social image when no SEO image is set.",
              },
            },
            {
              name: "coverImageAlt",
              type: "text",
              label: "Cover image alt text",
            },
          ],
        },
        {
          label: "SEO",
          fields: [seoField],
        },
      ],
    },
  ],
};
