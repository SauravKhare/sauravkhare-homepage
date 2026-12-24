import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'siteglobal_header'
          AND column_name = 'sub_heading'
      ) THEN
        ALTER TABLE "siteglobal_header" ALTER COLUMN "sub_heading" DROP NOT NULL;
      END IF;
    END $$;
  `);
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info("Skipping strict constraint restoration for safety");
}
