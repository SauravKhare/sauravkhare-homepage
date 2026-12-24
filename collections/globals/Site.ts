import { GlobalConfig } from "payload";
import { seoField } from "@/fields/SEO";
import { socialPlatformField } from "@/fields/SocialPlatform";
import { navLinkField } from "@/fields/NavLink";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Site: GlobalConfig = {
  slug: "site",
  label: "Site Settings",
  admin: {
    group: "Settings",
    description:
      "Identity, navigation and site-wide details used on every page.",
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
          label: "Identity",
          fields: [
            {
              name: "brandName",
              type: "text",
              required: true,
              defaultValue: "Saurav Khare",
              label: "Brand Name",
            },
            {
              name: "brandLink",
              type: "text",
              defaultValue: "/",
              label: "Brand / Home Link",
              admin: {
                description:
                  "Where the header brand name points. Defaults to home.",
              },
            },
            {
              name: "email",
              type: "text",
              required: true,
              defaultValue: "hello@sauravkhare.com",
              label: "Contact Email",
            },
            {
              name: "resume",
              type: "upload",
              relationTo: "documents",
              label: "Résumé PDF",
            },
          ],
        },
        {
          label: "Navigation",
          fields: [
            {
              name: "headerNavLinks",
              type: "array",
              label: "Header Navigation Links",
              fields: [...navLinkField],
            },
            {
              name: "footerNavLinks",
              type: "array",
              label: "Footer Navigation Links",
              fields: [...navLinkField],
            },
          ],
        },
        {
          label: "Social & Footer",
          fields: [
            {
              name: "socialPlatforms",
              type: "array",
              label: "Social Links",
              fields: [...socialPlatformField],
            },
            {
              name: "footerQuote",
              type: "text",
              label: "Footer Quote",
              defaultValue: "PER ASPERA AD ASTRA",
              admin: {
                description:
                  "Large decorative line at the bottom of every page.",
              },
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
