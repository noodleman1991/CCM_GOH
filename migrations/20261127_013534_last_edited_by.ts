import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ADD COLUMN "last_edited_by" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_last_edited_by" varchar;
  ALTER TABLE "projects" ADD COLUMN "last_edited_by" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_last_edited_by" varchar;
  ALTER TABLE "project_pages" ADD COLUMN "last_edited_by" varchar;
  ALTER TABLE "_project_pages_v" ADD COLUMN "version_last_edited_by" varchar;
  ALTER TABLE "reader_documents" ADD COLUMN "last_edited_by" varchar;
  ALTER TABLE "_reader_documents_v" ADD COLUMN "version_last_edited_by" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" DROP COLUMN "last_edited_by";
  ALTER TABLE "_pages_v" DROP COLUMN "version_last_edited_by";
  ALTER TABLE "projects" DROP COLUMN "last_edited_by";
  ALTER TABLE "_projects_v" DROP COLUMN "version_last_edited_by";
  ALTER TABLE "project_pages" DROP COLUMN "last_edited_by";
  ALTER TABLE "_project_pages_v" DROP COLUMN "version_last_edited_by";
  ALTER TABLE "reader_documents" DROP COLUMN "last_edited_by";
  ALTER TABLE "_reader_documents_v" DROP COLUMN "version_last_edited_by";`)
}
