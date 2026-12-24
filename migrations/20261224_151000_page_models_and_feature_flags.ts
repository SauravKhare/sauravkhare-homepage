import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site" ADD COLUMN "footer_quote" varchar DEFAULT 'PER ASPERA AD ASTRA';

  CREATE TABLE "home_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar NOT NULL,
    "bio" jsonb,
    "intro_secondary" varchar,
    "availability" varchar DEFAULT 'Available for new work',
    "location" varchar DEFAULT 'Bengaluru, India',
    "time_zone" varchar DEFAULT 'Asia/Kolkata',
    "time_zone_label" varchar DEFAULT 'IST',
    "work_heading" varchar DEFAULT 'selected work.',
    "experience_heading" varchar DEFAULT 'experience.',
    "writing_heading" varchar DEFAULT 'writing.',
    "contact_heading" varchar DEFAULT 'contact.',
    "full_resume_label" varchar DEFAULT 'Full résumé',
    "all_writing_label" varchar DEFAULT 'All writing',
    "contact_body" varchar,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "writing_page" (
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar DEFAULT 'Writing',
    "heading" varchar DEFAULT 'Notes on interfaces, mostly.',
    "intro" varchar DEFAULT 'Essays, notebooks and fragments from the space between interface design and engineering.',
    "fallback_cover_id" integer,
    "fallback_cover_alt" varchar,
    "og_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "feature_flags" (
    "id" serial PRIMARY KEY NOT NULL,
    "home_sections_hero" boolean DEFAULT true,
    "home_sections_work" boolean DEFAULT true,
    "home_sections_experience" boolean DEFAULT true,
    "home_sections_writing" boolean DEFAULT true,
    "home_sections_contact" boolean DEFAULT true,
    "site_features_archive" boolean DEFAULT true,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  INSERT INTO "home_page" (
    "eyebrow", "bio", "contact_body", "updated_at", "created_at"
  )
  SELECT
    COALESCE(h."eyebrow", 'Frontend engineer'),
    h."bio",
    COALESCE(c."eyebrow", ''),
    COALESCE(h."updated_at", now()),
    COALESCE(h."created_at", now())
  FROM (SELECT 1) AS anchor
  LEFT JOIN (SELECT * FROM "hero" ORDER BY "id" LIMIT 1) h ON true
  LEFT JOIN (SELECT * FROM "contact" ORDER BY "id" LIMIT 1) c ON true;

  INSERT INTO "writing_page" (
    "fallback_cover_id", "fallback_cover_alt", "og_image_id", "updated_at", "created_at"
  )
  SELECT
    b."images_fallback_cover_id",
    b."images_fallback_cover_alt",
    b."images_og_image_id",
    COALESCE(b."updated_at", now()),
    COALESCE(b."created_at", now())
  FROM (SELECT 1) AS anchor
  LEFT JOIN (SELECT * FROM "blog" ORDER BY "id" LIMIT 1) b ON true;

  INSERT INTO "feature_flags" (
    "home_sections_hero", "home_sections_work", "home_sections_experience",
    "home_sections_writing", "home_sections_contact", "site_features_archive",
    "updated_at", "created_at"
  )
  SELECT
    COALESCE((SELECT "section_visibility_hero" FROM "site" ORDER BY "id" LIMIT 1), true),
    COALESCE((SELECT "section_visibility_showcase" FROM "site" ORDER BY "id" LIMIT 1), true),
    COALESCE((SELECT "section_visibility_experience" FROM "site" ORDER BY "id" LIMIT 1), true),
    COALESCE((SELECT "section_visibility_notes" FROM "site" ORDER BY "id" LIMIT 1), true),
    COALESCE((SELECT "section_visibility_contact" FROM "site" ORDER BY "id" LIMIT 1), true),
    COALESCE((SELECT "section_visibility_archives" FROM "site" ORDER BY "id" LIMIT 1), true),
    now(), now();

  UPDATE "site"
  SET "footer_quote" = COALESCE(
    NULLIF((SELECT "decorative_text" FROM "footerconfig" ORDER BY "id" LIMIT 1), ''),
    "footer_quote",
    'PER ASPERA AD ASTRA'
  );

  ALTER TABLE "writing_page" ADD CONSTRAINT "writing_page_fallback_cover_id_media_id_fk" FOREIGN KEY ("fallback_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "writing_page" ADD CONSTRAINT "writing_page_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "writing_page_fallback_cover_idx" ON "writing_page" USING btree ("fallback_cover_id");
  CREATE INDEX "writing_page_og_image_idx" ON "writing_page" USING btree ("og_image_id");

  ALTER TABLE "site"
    DROP COLUMN IF EXISTS "section_visibility_hero",
    DROP COLUMN IF EXISTS "section_visibility_now",
    DROP COLUMN IF EXISTS "section_visibility_capabilities",
    DROP COLUMN IF EXISTS "section_visibility_experience",
    DROP COLUMN IF EXISTS "section_visibility_showcase",
    DROP COLUMN IF EXISTS "section_visibility_last_seen",
    DROP COLUMN IF EXISTS "section_visibility_contact",
    DROP COLUMN IF EXISTS "section_visibility_archives",
    DROP COLUMN IF EXISTS "section_visibility_notes";

  DROP TABLE IF EXISTS "hero" CASCADE;
  DROP TABLE IF EXISTS "hero_sub_heading" CASCADE;
  DROP TABLE IF EXISTS "hero_marquee_items" CASCADE;
  DROP TABLE IF EXISTS "contact" CASCADE;
  DROP TABLE IF EXISTS "footerconfig" CASCADE;
  DROP TABLE IF EXISTS "blog" CASCADE;
  DROP TABLE IF EXISTS "capabilities" CASCADE;
  DROP TABLE IF EXISTS "capabilities_config" CASCADE;
  DROP TABLE IF EXISTS "now" CASCADE;
  DROP TABLE IF EXISTS "now_disciplines" CASCADE;
  DROP TABLE IF EXISTS "experience" CASCADE;
  DROP TABLE IF EXISTS "showcase" CASCADE;
  DROP TABLE IF EXISTS "lastseen" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_hero_image_position";`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "feature_flags" CASCADE;
  DROP TABLE IF EXISTS "writing_page" CASCADE;
  DROP TABLE IF EXISTS "home_page" CASCADE;
  ALTER TABLE "site" DROP COLUMN IF EXISTS "footer_quote";
  ALTER TABLE "site" ADD COLUMN "section_visibility_hero" boolean DEFAULT true;
  ALTER TABLE "site" ADD COLUMN "section_visibility_experience" boolean DEFAULT true;
  ALTER TABLE "site" ADD COLUMN "section_visibility_showcase" boolean DEFAULT true;
  ALTER TABLE "site" ADD COLUMN "section_visibility_contact" boolean DEFAULT true;
  ALTER TABLE "site" ADD COLUMN "section_visibility_archives" boolean DEFAULT true;`);
}
