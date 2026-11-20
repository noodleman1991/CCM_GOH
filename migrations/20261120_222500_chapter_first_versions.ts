import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Reader chapters got drafts in 20261120_210655_reader_documents, which only
 * marked the existing chapters published. With drafts, the admin's list and
 * every draft-aware read look in the versions table — where the chapters had
 * no row, so editors would not have seen them. This writes each chapter that
 * has no version yet its first one: published, and the latest (2026-11-20).
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  INSERT INTO "_docs_chapters_v" (
    "parent_id", "version_sanity_updated_at", "version_document_id", "version_collection", "version_title",
    "version_slug", "version_order", "version_body", "version_updated_at", "version_created_at",
    "version__status", "created_at", "updated_at", "latest"
  )
  SELECT c."id", c."sanity_updated_at", c."document_id", c."collection", c."title",
    c."slug", c."order", c."body", c."updated_at", c."created_at",
    'published', c."updated_at", c."updated_at", true
  FROM "docs_chapters" c
  WHERE NOT EXISTS (SELECT 1 FROM "_docs_chapters_v" v WHERE v."parent_id" = c."id");`)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Nothing to undo: the versions written here are ordinary history, and
  // rolling back 20261120_210655_reader_documents drops the table itself.
}
