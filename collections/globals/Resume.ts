import { GlobalConfig } from "payload";
import { invalidateContent } from "@/lib/invalidate-content";
import { isAuthenticated, publicRead } from "@/lib/access";

export const Resume: GlobalConfig = {
  slug: "resume",
  label: "Résumé Page",
  admin: {
    group: "Pages",
    description:
      "Introduction and labels for the résumé page. Work history comes from Experiences.",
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
      defaultValue: "Résumé — CV",
      label: "Eyebrow",
    },
    {
      name: "heading",
      type: "text",
      defaultValue: "Six years of building for the web",
      label: "Heading",
    },
    {
      name: "intro",
      type: "textarea",
      defaultValue:
        "A frontend engineer focused on fast, stable, well-structured interfaces across the React and Next.js ecosystem.",
      label: "Introduction",
    },
    {
      name: "skillsHeading",
      type: "text",
      defaultValue: "Skills",
      label: "Skills heading",
    },
    {
      name: "historyHeading",
      type: "text",
      defaultValue: "Work history",
      label: "Work history heading",
    },
    {
      name: "pdfLabel",
      type: "text",
      defaultValue: "Download PDF",
      label: "PDF link label",
      admin: {
        description:
          "Shown only when a résumé PDF is uploaded in Site Settings.",
      },
    },
  ],
};
