import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_technologies_group" AS ENUM('Languages', 'Frameworks', 'Styling', 'Design', 'Tooling', 'Data');

  CREATE TABLE "experiences_highlights" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "text" varchar NOT NULL
  );

  CREATE TABLE "resume" (
    "id" serial PRIMARY KEY NOT NULL,
    "eyebrow" varchar DEFAULT 'Résumé — CV',
    "heading" varchar DEFAULT 'Six years of building for the web',
    "intro" varchar DEFAULT 'A frontend engineer focused on fast, stable, well-structured interfaces across the React and Next.js ecosystem.',
    "skills_heading" varchar DEFAULT 'Skills',
    "history_heading" varchar DEFAULT 'Work history',
    "pdf_label" varchar DEFAULT 'Download PDF',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "experiences" ADD COLUMN "location" varchar;
  ALTER TABLE "technologies" ADD COLUMN "group" "enum_technologies_group";
  ALTER TABLE "projects" ADD COLUMN "year" varchar;
  ALTER TABLE "archives" ADD COLUMN "helper_text" varchar DEFAULT 'pick a year — they''re frozen in there →';
  ALTER TABLE "archives_records" ADD COLUMN "screenshot_id" integer;

  ALTER TABLE "experiences_highlights" ADD CONSTRAINT "experiences_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "experiences_highlights_order_idx" ON "experiences_highlights" USING btree ("_order");
  CREATE INDEX "experiences_highlights_parent_id_idx" ON "experiences_highlights" USING btree ("_parent_id");

  ALTER TABLE "archives_records" ADD CONSTRAINT "archives_records_screenshot_id_media_id_fk" FOREIGN KEY ("screenshot_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "archives_records_screenshot_idx" ON "archives_records" USING btree ("screenshot_id");`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "archives_records_screenshot_idx";
  ALTER TABLE "archives_records" DROP CONSTRAINT "archives_records_screenshot_id_media_id_fk";
  ALTER TABLE "archives_records" DROP COLUMN "screenshot_id";
  ALTER TABLE "archives" DROP COLUMN "helper_text";
  ALTER TABLE "projects" DROP COLUMN "year";
  ALTER TABLE "technologies" DROP COLUMN "group";
  ALTER TABLE "experiences" DROP COLUMN "location";
  DROP TABLE "resume" CASCADE;
  DROP TABLE "experiences_highlights" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_technologies_group";`);
}
