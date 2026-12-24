import { GlobalConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home Page",
  admin: {
    group: "Pages",
    description:
      "Introduction, section headings and contact copy for the homepage.",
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
          label: "Hero",
          fields: [
            {
              name: "eyebrow",
              type: "text",
              required: true,
              label: "Role Label",
              admin: {
                description:
                  "Small line above your name, e.g. Frontend engineer.",
              },
            },
            {
              name: "bio",
              type: "richText",
              label: "Introduction",
              admin: {
                description:
                  "First paragraph is shown in the primary text tone.",
              },
            },
            {
              name: "introSecondary",
              type: "textarea",
              label: "Second paragraph",
              admin: {
                description: "Shown below the introduction in a quieter tone.",
              },
            },
            {
              name: "availability",
              type: "text",
              label: "Availability",
              defaultValue: "Available for new work",
            },
            {
              name: "location",
              type: "text",
              label: "Location",
              defaultValue: "Bengaluru, India",
            },
            {
              type: "row",
              fields: [
                {
                  name: "timeZone",
                  type: "text",
                  label: "IANA time zone",
                  defaultValue: "Asia/Kolkata",
                  admin: {
                    description: "Used for the live local time.",
                  },
                },
                {
                  name: "timeZoneLabel",
                  type: "text",
                  label: "Time zone label",
                  defaultValue: "IST",
                },
              ],
            },
          ],
        },
        {
          label: "Sections",
          fields: [
            {
              name: "workHeading",
              type: "text",
              label: "Work heading",
              defaultValue: "selected work.",
            },
            {
              name: "experienceHeading",
              type: "text",
              label: "Experience heading",
              defaultValue: "experience.",
            },
            {
              name: "writingHeading",
              type: "text",
              label: "Writing heading",
              defaultValue: "writing.",
            },
            {
              name: "contactHeading",
              type: "text",
              label: "Contact heading",
              defaultValue: "contact.",
            },
            {
              type: "row",
              fields: [
                {
                  name: "fullResumeLabel",
                  type: "text",
                  label: "Full résumé link label",
                  defaultValue: "Full résumé",
                },
                {
                  name: "allWritingLabel",
                  type: "text",
                  label: "All writing link label",
                  defaultValue: "All writing",
                },
              ],
            },
          ],
        },
        {
          label: "Contact",
          fields: [
            {
              name: "contactBody",
              type: "textarea",
              label: "Contact copy",
              admin: {
                description: "Paragraph shown above the email address.",
              },
            },
          ],
        },
      ],
    },
  ],
};
