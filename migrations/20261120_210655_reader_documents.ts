import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_reader_documents_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__reader_documents_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__reader_documents_v_published_locale" AS ENUM('en', 'es', 'fr', 'ar');
  CREATE TYPE "public"."enum_docs_chapters_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__docs_chapters_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__docs_chapters_v_published_locale" AS ENUM('en', 'es', 'fr', 'ar');
  CREATE TABLE "reader_documents" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"project_id" varchar,
  	"research_output_id" varchar,
  	"cover_asset_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_reader_documents_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "reader_documents_locales" (
  	"title" varchar,
  	"summary" varchar,
  	"cover_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_reader_documents_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version_slug" varchar,
  	"version_project_id" varchar,
  	"version_research_output_id" varchar,
  	"version_cover_asset_id" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__reader_documents_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__reader_documents_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_reader_documents_v_locales" (
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_cover_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_docs_chapters_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version_sanity_updated_at" timestamp(3) with time zone,
  	"version_document_id" varchar,
  	"version_collection" varchar DEFAULT 'global-agenda',
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_order" numeric,
  	"version_body" jsonb,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__docs_chapters_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__docs_chapters_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  DROP INDEX "docs_chapters_slug_idx";
  ALTER TABLE "docs_chapters" ALTER COLUMN "collection" DROP NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "order" DROP NOT NULL;
  ALTER TABLE "docs_chapters" ADD COLUMN "document_id" varchar;
  ALTER TABLE "docs_chapters" ADD COLUMN "_status" "enum_docs_chapters_status" DEFAULT 'draft';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "reader_documents" ADD CONSTRAINT "reader_documents_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reader_documents" ADD CONSTRAINT "reader_documents_research_output_id_research_outputs_id_fk" FOREIGN KEY ("research_output_id") REFERENCES "public"."research_outputs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reader_documents" ADD CONSTRAINT "reader_documents_cover_asset_id_media_id_fk" FOREIGN KEY ("cover_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reader_documents_locales" ADD CONSTRAINT "reader_documents_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reader_documents_v" ADD CONSTRAINT "_reader_documents_v_parent_id_reader_documents_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."reader_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reader_documents_v" ADD CONSTRAINT "_reader_documents_v_version_project_id_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reader_documents_v" ADD CONSTRAINT "_reader_documents_v_version_research_output_id_research_outputs_id_fk" FOREIGN KEY ("version_research_output_id") REFERENCES "public"."research_outputs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reader_documents_v" ADD CONSTRAINT "_reader_documents_v_version_cover_asset_id_media_id_fk" FOREIGN KEY ("version_cover_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reader_documents_v_locales" ADD CONSTRAINT "_reader_documents_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_reader_documents_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_docs_chapters_v" ADD CONSTRAINT "_docs_chapters_v_parent_id_docs_chapters_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."docs_chapters"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_docs_chapters_v" ADD CONSTRAINT "_docs_chapters_v_version_document_id_reader_documents_id_fk" FOREIGN KEY ("version_document_id") REFERENCES "public"."reader_documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "reader_documents_slug_idx" ON "reader_documents" USING btree ("slug");
  CREATE INDEX "reader_documents_project_idx" ON "reader_documents" USING btree ("project_id");
  CREATE INDEX "reader_documents_research_output_idx" ON "reader_documents" USING btree ("research_output_id");
  CREATE INDEX "reader_documents_cover_cover_asset_idx" ON "reader_documents" USING btree ("cover_asset_id");
  CREATE INDEX "reader_documents_updated_at_idx" ON "reader_documents" USING btree ("updated_at");
  CREATE INDEX "reader_documents_created_at_idx" ON "reader_documents" USING btree ("created_at");
  CREATE INDEX "reader_documents__status_idx" ON "reader_documents" USING btree ("_status");
  CREATE UNIQUE INDEX "reader_documents_locales_locale_parent_id_unique" ON "reader_documents_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_reader_documents_v_parent_idx" ON "_reader_documents_v" USING btree ("parent_id");
  CREATE INDEX "_reader_documents_v_version_version_slug_idx" ON "_reader_documents_v" USING btree ("version_slug");
  CREATE INDEX "_reader_documents_v_version_version_project_idx" ON "_reader_documents_v" USING btree ("version_project_id");
  CREATE INDEX "_reader_documents_v_version_version_research_output_idx" ON "_reader_documents_v" USING btree ("version_research_output_id");
  CREATE INDEX "_reader_documents_v_version_cover_version_cover_asset_idx" ON "_reader_documents_v" USING btree ("version_cover_asset_id");
  CREATE INDEX "_reader_documents_v_version_version_updated_at_idx" ON "_reader_documents_v" USING btree ("version_updated_at");
  CREATE INDEX "_reader_documents_v_version_version_created_at_idx" ON "_reader_documents_v" USING btree ("version_created_at");
  CREATE INDEX "_reader_documents_v_version_version__status_idx" ON "_reader_documents_v" USING btree ("version__status");
  CREATE INDEX "_reader_documents_v_created_at_idx" ON "_reader_documents_v" USING btree ("created_at");
  CREATE INDEX "_reader_documents_v_updated_at_idx" ON "_reader_documents_v" USING btree ("updated_at");
  CREATE INDEX "_reader_documents_v_snapshot_idx" ON "_reader_documents_v" USING btree ("snapshot");
  CREATE INDEX "_reader_documents_v_published_locale_idx" ON "_reader_documents_v" USING btree ("published_locale");
  CREATE INDEX "_reader_documents_v_latest_idx" ON "_reader_documents_v" USING btree ("latest");
  CREATE INDEX "_reader_documents_v_autosave_idx" ON "_reader_documents_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_reader_documents_v_locales_locale_parent_id_unique" ON "_reader_documents_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_docs_chapters_v_parent_idx" ON "_docs_chapters_v" USING btree ("parent_id");
  CREATE INDEX "_docs_chapters_v_version_version_sanity_updated_at_idx" ON "_docs_chapters_v" USING btree ("version_sanity_updated_at");
  CREATE INDEX "_docs_chapters_v_version_version_document_idx" ON "_docs_chapters_v" USING btree ("version_document_id");
  CREATE INDEX "_docs_chapters_v_version_version_collection_idx" ON "_docs_chapters_v" USING btree ("version_collection");
  CREATE INDEX "_docs_chapters_v_version_version_slug_idx" ON "_docs_chapters_v" USING btree ("version_slug");
  CREATE INDEX "_docs_chapters_v_version_version_updated_at_idx" ON "_docs_chapters_v" USING btree ("version_updated_at");
  CREATE INDEX "_docs_chapters_v_version_version_created_at_idx" ON "_docs_chapters_v" USING btree ("version_created_at");
  CREATE INDEX "_docs_chapters_v_version_version__status_idx" ON "_docs_chapters_v" USING btree ("version__status");
  CREATE INDEX "_docs_chapters_v_created_at_idx" ON "_docs_chapters_v" USING btree ("created_at");
  CREATE INDEX "_docs_chapters_v_updated_at_idx" ON "_docs_chapters_v" USING btree ("updated_at");
  CREATE INDEX "_docs_chapters_v_snapshot_idx" ON "_docs_chapters_v" USING btree ("snapshot");
  CREATE INDEX "_docs_chapters_v_published_locale_idx" ON "_docs_chapters_v" USING btree ("published_locale");
  CREATE INDEX "_docs_chapters_v_latest_idx" ON "_docs_chapters_v" USING btree ("latest");
  CREATE INDEX "_docs_chapters_v_autosave_idx" ON "_docs_chapters_v" USING btree ("autosave");
  CREATE INDEX "version_collection_version_slug_idx" ON "_docs_chapters_v" USING btree ("version_collection","version_slug");
  ALTER TABLE "docs_chapters" ADD CONSTRAINT "docs_chapters_document_id_reader_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."reader_documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "docs_chapters_document_idx" ON "docs_chapters" USING btree ("document_id");
  CREATE INDEX "docs_chapters_collection_idx" ON "docs_chapters" USING btree ("collection");
  CREATE INDEX "docs_chapters__status_idx" ON "docs_chapters" USING btree ("_status");
  CREATE UNIQUE INDEX "collection_slug_idx" ON "docs_chapters" USING btree ("collection","slug");
  CREATE INDEX "payload_locked_documents_rels_reader_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("reader_documents_id");
  CREATE INDEX "docs_chapters_slug_idx" ON "docs_chapters" USING btree ("slug");

  -- The reader's chapters were live before drafts existed: keep them published (2026-11-20).
  UPDATE "docs_chapters" SET "_status" = 'published' WHERE "_status" IS NULL OR "_status" = 'draft';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "reader_documents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "reader_documents_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reader_documents_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_reader_documents_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_docs_chapters_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "reader_documents" CASCADE;
  DROP TABLE "reader_documents_locales" CASCADE;
  DROP TABLE "_reader_documents_v" CASCADE;
  DROP TABLE "_reader_documents_v_locales" CASCADE;
  DROP TABLE "_docs_chapters_v" CASCADE;
  ALTER TABLE "docs_chapters" DROP CONSTRAINT "docs_chapters_document_id_reader_documents_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_reader_documents_fk";
  
  DROP INDEX "docs_chapters_document_idx";
  DROP INDEX "docs_chapters_collection_idx";
  DROP INDEX "docs_chapters__status_idx";
  DROP INDEX "collection_slug_idx";
  DROP INDEX "payload_locked_documents_rels_reader_documents_id_idx";
  DROP INDEX "docs_chapters_slug_idx";
  ALTER TABLE "docs_chapters" ALTER COLUMN "collection" SET NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "docs_chapters" ALTER COLUMN "order" SET NOT NULL;
  CREATE UNIQUE INDEX "docs_chapters_slug_idx" ON "docs_chapters" USING btree ("slug");
  ALTER TABLE "docs_chapters" DROP COLUMN "document_id";
  ALTER TABLE "docs_chapters" DROP COLUMN "_status";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "reader_documents_id";
  DROP TYPE "public"."enum_reader_documents_status";
  DROP TYPE "public"."enum__reader_documents_v_version_status";
  DROP TYPE "public"."enum__reader_documents_v_published_locale";
  DROP TYPE "public"."enum_docs_chapters_status";
  DROP TYPE "public"."enum__docs_chapters_v_version_status";
  DROP TYPE "public"."enum__docs_chapters_v_published_locale";`)
}
