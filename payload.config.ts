import { postgresAdapter } from "@payloadcms/db-postgres";
import {
  BlocksFeature,
  CodeBlock,
  lexicalEditor,
} from "@payloadcms/richtext-lexical";
import { TextColorFeature } from "@/fields/textColor/server";
import { buildConfig, SharpDependency } from "payload";
import { resendAdapter } from "@payloadcms/email-resend";

import { cloudinaryStorage } from "@/lib/storage/cloudinary";
import { getPayloadEnv } from "@/lib/env";

import { Users } from "@/collections/Users";
import { Media } from "@/collections/Media";
import { Experiences } from "@/collections/Experiences";
import { Technologies } from "@/collections/Technologies";
import { Projects } from "@/collections/Projects";
import { Documents } from "@/collections/Documents";
import { Posts } from "@/collections/Posts";

import { Site } from "@/collections/globals/Site";
import { HomePage } from "@/collections/globals/HomePage";
import { WritingPage } from "@/collections/globals/WritingPage";
import { Archives } from "@/collections/globals/Archives";
import { Resume } from "@/collections/globals/Resume";
import { FeatureFlags } from "@/collections/globals/FeatureFlags";

import { fileURLToPath } from "url";
import path from "path";
import sharp from "sharp";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const env = getPayloadEnv();

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  globals: [HomePage, WritingPage, Archives, Resume, Site, FeatureFlags],
  collections: [
    Posts,
    Projects,
    Experiences,
    Technologies,
    Media,
    Documents,
    Users,
  ],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      TextColorFeature(),
      BlocksFeature({
        blocks: [CodeBlock()],
      }),
    ],
  }),
  graphQL: {
    disable: true,
  },
  secret: env.secret,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: env.databaseUri,
    },
    push: false,
  }),
  ...(env.resendApiKey
    ? {
        email: resendAdapter({
          defaultFromAddress: "hello@sauravkhare.com",
          defaultFromName: "Saurav",
          apiKey: env.resendApiKey,
        }),
      }
    : {}),
  sharp: sharp as SharpDependency,
  plugins: [
    cloudinaryStorage({
      collections: {
        media: true,
        documents: {
          disablePayloadAccessControl: true,
        },
      },
      cloudConfig: env.cloudinary,
      folder: "homepage",
    }),
  ],
});
