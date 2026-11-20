import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_regional_communities_blocks_report_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_report_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_report_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_report_2_chapt_1cpmu0i" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_report_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_report_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_report_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_report_2_chapte_xd9fwk" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TABLE "pages_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_report_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_report_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_report_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_report_2_chapt_1cpmu0i" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_report_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_report_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_report_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_report_2_chapte_xd9fwk" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_report_locales" (
  	"heading" varchar,
  	"blurb" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_report_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"blurb" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "regional_communities_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_regional_communities_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "special_communities_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_special_communities_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_projects_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "project_pages_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_project_pages_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "homepage_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "_homepage_v_rels" ADD COLUMN "reader_documents_id" varchar;
  ALTER TABLE "pages_blocks_report" ADD CONSTRAINT "pages_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_report_locales" ADD CONSTRAINT "pages_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_report_2" ADD CONSTRAINT "pages_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_report" ADD CONSTRAINT "_pages_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_report_locales" ADD CONSTRAINT "_pages_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_report_2" ADD CONSTRAINT "_pages_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_report" ADD CONSTRAINT "regional_communities_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_report_locales" ADD CONSTRAINT "regional_communities_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_report_2" ADD CONSTRAINT "regional_communities_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_report" ADD CONSTRAINT "_regional_communities_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_report_locales" ADD CONSTRAINT "_regional_communities_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_report_2" ADD CONSTRAINT "_regional_communities_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_report" ADD CONSTRAINT "special_communities_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_report_locales" ADD CONSTRAINT "special_communities_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_report_2" ADD CONSTRAINT "special_communities_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_report" ADD CONSTRAINT "_special_communities_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_report_locales" ADD CONSTRAINT "_special_communities_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_report_2" ADD CONSTRAINT "_special_communities_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_report" ADD CONSTRAINT "projects_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_report_locales" ADD CONSTRAINT "projects_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_report_2" ADD CONSTRAINT "projects_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_report" ADD CONSTRAINT "_projects_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_report_locales" ADD CONSTRAINT "_projects_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_report_2" ADD CONSTRAINT "_projects_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_report" ADD CONSTRAINT "project_pages_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_report_locales" ADD CONSTRAINT "project_pages_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_report_2" ADD CONSTRAINT "project_pages_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_report" ADD CONSTRAINT "_project_pages_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_report_locales" ADD CONSTRAINT "_project_pages_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_report_2" ADD CONSTRAINT "_project_pages_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_report" ADD CONSTRAINT "homepage_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_report_locales" ADD CONSTRAINT "homepage_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_report_2" ADD CONSTRAINT "homepage_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_report" ADD CONSTRAINT "_homepage_v_blocks_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_report_locales" ADD CONSTRAINT "_homepage_v_blocks_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_report_2" ADD CONSTRAINT "_homepage_v_blocks_report_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_report_order_idx" ON "pages_blocks_report" USING btree ("_order");
  CREATE INDEX "pages_blocks_report_parent_id_idx" ON "pages_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_report_path_idx" ON "pages_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_report_locales_locale_parent_id_unique" ON "pages_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_report_2_order_idx" ON "pages_blocks_report_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_report_2_parent_id_idx" ON "pages_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_report_2_path_idx" ON "pages_blocks_report_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_report_2_locale_idx" ON "pages_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_report_order_idx" ON "_pages_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_report_parent_id_idx" ON "_pages_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_report_path_idx" ON "_pages_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_report_locales_locale_parent_id_unique" ON "_pages_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_report_2_order_idx" ON "_pages_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_report_2_parent_id_idx" ON "_pages_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_report_2_path_idx" ON "_pages_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_report_2_locale_idx" ON "_pages_v_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_report_order_idx" ON "regional_communities_blocks_report" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_report_parent_id_idx" ON "regional_communities_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_report_path_idx" ON "regional_communities_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_report_locales_locale_parent_id_" ON "regional_communities_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_report_2_order_idx" ON "regional_communities_blocks_report_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_report_2_parent_id_idx" ON "regional_communities_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_report_2_path_idx" ON "regional_communities_blocks_report_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_report_2_locale_idx" ON "regional_communities_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_report_order_idx" ON "_regional_communities_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_report_parent_id_idx" ON "_regional_communities_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_report_path_idx" ON "_regional_communities_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_report_locales_locale_parent_" ON "_regional_communities_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_report_2_order_idx" ON "_regional_communities_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_report_2_parent_id_idx" ON "_regional_communities_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_report_2_path_idx" ON "_regional_communities_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_report_2_locale_idx" ON "_regional_communities_v_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_report_order_idx" ON "special_communities_blocks_report" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_report_parent_id_idx" ON "special_communities_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_report_path_idx" ON "special_communities_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_report_locales_locale_parent_id_u" ON "special_communities_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_report_2_order_idx" ON "special_communities_blocks_report_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_report_2_parent_id_idx" ON "special_communities_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_report_2_path_idx" ON "special_communities_blocks_report_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_report_2_locale_idx" ON "special_communities_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_report_order_idx" ON "_special_communities_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_report_parent_id_idx" ON "_special_communities_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_report_path_idx" ON "_special_communities_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_report_locales_locale_parent_i" ON "_special_communities_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_report_2_order_idx" ON "_special_communities_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_report_2_parent_id_idx" ON "_special_communities_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_report_2_path_idx" ON "_special_communities_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_report_2_locale_idx" ON "_special_communities_v_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_report_order_idx" ON "projects_blocks_report" USING btree ("_order");
  CREATE INDEX "projects_blocks_report_parent_id_idx" ON "projects_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_report_path_idx" ON "projects_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_report_locales_locale_parent_id_unique" ON "projects_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_report_2_order_idx" ON "projects_blocks_report_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_report_2_parent_id_idx" ON "projects_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_report_2_path_idx" ON "projects_blocks_report_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_report_2_locale_idx" ON "projects_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_report_order_idx" ON "_projects_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_report_parent_id_idx" ON "_projects_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_report_path_idx" ON "_projects_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_report_locales_locale_parent_id_unique" ON "_projects_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_report_2_order_idx" ON "_projects_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_report_2_parent_id_idx" ON "_projects_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_report_2_path_idx" ON "_projects_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_report_2_locale_idx" ON "_projects_v_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_report_order_idx" ON "project_pages_blocks_report" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_report_parent_id_idx" ON "project_pages_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_report_path_idx" ON "project_pages_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_report_locales_locale_parent_id_unique" ON "project_pages_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_report_2_order_idx" ON "project_pages_blocks_report_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_report_2_parent_id_idx" ON "project_pages_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_report_2_path_idx" ON "project_pages_blocks_report_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_report_2_locale_idx" ON "project_pages_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_report_order_idx" ON "_project_pages_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_report_parent_id_idx" ON "_project_pages_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_report_path_idx" ON "_project_pages_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_report_locales_locale_parent_id_uniq" ON "_project_pages_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_report_2_order_idx" ON "_project_pages_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_report_2_parent_id_idx" ON "_project_pages_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_report_2_path_idx" ON "_project_pages_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_report_2_locale_idx" ON "_project_pages_v_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_report_order_idx" ON "homepage_blocks_report" USING btree ("_order");
  CREATE INDEX "homepage_blocks_report_parent_id_idx" ON "homepage_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_report_path_idx" ON "homepage_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_report_locales_locale_parent_id_unique" ON "homepage_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_report_2_order_idx" ON "homepage_blocks_report_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_report_2_parent_id_idx" ON "homepage_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_report_2_path_idx" ON "homepage_blocks_report_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_report_2_locale_idx" ON "homepage_blocks_report_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_report_order_idx" ON "_homepage_v_blocks_report" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_report_parent_id_idx" ON "_homepage_v_blocks_report" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_report_path_idx" ON "_homepage_v_blocks_report" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_report_locales_locale_parent_id_unique" ON "_homepage_v_blocks_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_report_2_order_idx" ON "_homepage_v_blocks_report_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_report_2_parent_id_idx" ON "_homepage_v_blocks_report_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_report_2_path_idx" ON "_homepage_v_blocks_report_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_report_2_locale_idx" ON "_homepage_v_blocks_report_2" USING btree ("_locale");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_rels" ADD CONSTRAINT "regional_communities_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_rels" ADD CONSTRAINT "_regional_communities_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_reader_documents_fk" FOREIGN KEY ("reader_documents_id") REFERENCES "public"."reader_documents"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_reader_documents_id_idx" ON "pages_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_pages_v_rels_reader_documents_id_idx" ON "_pages_v_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "regional_communities_rels_reader_documents_id_idx" ON "regional_communities_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_regional_communities_v_rels_reader_documents_id_idx" ON "_regional_communities_v_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "special_communities_rels_reader_documents_id_idx" ON "special_communities_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_special_communities_v_rels_reader_documents_id_idx" ON "_special_communities_v_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "projects_rels_reader_documents_id_idx" ON "projects_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_projects_v_rels_reader_documents_id_idx" ON "_projects_v_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "project_pages_rels_reader_documents_id_idx" ON "project_pages_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_project_pages_v_rels_reader_documents_id_idx" ON "_project_pages_v_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "homepage_rels_reader_documents_id_idx" ON "homepage_rels" USING btree ("reader_documents_id","locale");
  CREATE INDEX "_homepage_v_rels_reader_documents_id_idx" ON "_homepage_v_rels" USING btree ("reader_documents_id","locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_report" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_report_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_report_2" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_report" CASCADE;
  DROP TABLE "pages_blocks_report_locales" CASCADE;
  DROP TABLE "pages_blocks_report_2" CASCADE;
  DROP TABLE "_pages_v_blocks_report" CASCADE;
  DROP TABLE "_pages_v_blocks_report_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_report_2" CASCADE;
  DROP TABLE "regional_communities_blocks_report" CASCADE;
  DROP TABLE "regional_communities_blocks_report_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_report_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_report" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_report_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_report_2" CASCADE;
  DROP TABLE "special_communities_blocks_report" CASCADE;
  DROP TABLE "special_communities_blocks_report_locales" CASCADE;
  DROP TABLE "special_communities_blocks_report_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_report" CASCADE;
  DROP TABLE "_special_communities_v_blocks_report_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_report_2" CASCADE;
  DROP TABLE "projects_blocks_report" CASCADE;
  DROP TABLE "projects_blocks_report_locales" CASCADE;
  DROP TABLE "projects_blocks_report_2" CASCADE;
  DROP TABLE "_projects_v_blocks_report" CASCADE;
  DROP TABLE "_projects_v_blocks_report_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_report_2" CASCADE;
  DROP TABLE "project_pages_blocks_report" CASCADE;
  DROP TABLE "project_pages_blocks_report_locales" CASCADE;
  DROP TABLE "project_pages_blocks_report_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_report" CASCADE;
  DROP TABLE "_project_pages_v_blocks_report_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_report_2" CASCADE;
  DROP TABLE "homepage_blocks_report" CASCADE;
  DROP TABLE "homepage_blocks_report_locales" CASCADE;
  DROP TABLE "homepage_blocks_report_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_report" CASCADE;
  DROP TABLE "_homepage_v_blocks_report_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_report_2" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_reader_documents_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_reader_documents_fk";
  
  ALTER TABLE "regional_communities_rels" DROP CONSTRAINT "regional_communities_rels_reader_documents_fk";
  
  ALTER TABLE "_regional_communities_v_rels" DROP CONSTRAINT "_regional_communities_v_rels_reader_documents_fk";
  
  ALTER TABLE "special_communities_rels" DROP CONSTRAINT "special_communities_rels_reader_documents_fk";
  
  ALTER TABLE "_special_communities_v_rels" DROP CONSTRAINT "_special_communities_v_rels_reader_documents_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_reader_documents_fk";
  
  ALTER TABLE "_projects_v_rels" DROP CONSTRAINT "_projects_v_rels_reader_documents_fk";
  
  ALTER TABLE "project_pages_rels" DROP CONSTRAINT "project_pages_rels_reader_documents_fk";
  
  ALTER TABLE "_project_pages_v_rels" DROP CONSTRAINT "_project_pages_v_rels_reader_documents_fk";
  
  ALTER TABLE "homepage_rels" DROP CONSTRAINT "homepage_rels_reader_documents_fk";
  
  ALTER TABLE "_homepage_v_rels" DROP CONSTRAINT "_homepage_v_rels_reader_documents_fk";
  
  DROP INDEX "pages_rels_reader_documents_id_idx";
  DROP INDEX "_pages_v_rels_reader_documents_id_idx";
  DROP INDEX "regional_communities_rels_reader_documents_id_idx";
  DROP INDEX "_regional_communities_v_rels_reader_documents_id_idx";
  DROP INDEX "special_communities_rels_reader_documents_id_idx";
  DROP INDEX "_special_communities_v_rels_reader_documents_id_idx";
  DROP INDEX "projects_rels_reader_documents_id_idx";
  DROP INDEX "_projects_v_rels_reader_documents_id_idx";
  DROP INDEX "project_pages_rels_reader_documents_id_idx";
  DROP INDEX "_project_pages_v_rels_reader_documents_id_idx";
  DROP INDEX "homepage_rels_reader_documents_id_idx";
  DROP INDEX "_homepage_v_rels_reader_documents_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "regional_communities_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_regional_communities_v_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "special_communities_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_special_communities_v_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "projects_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_projects_v_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "project_pages_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_project_pages_v_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "homepage_rels" DROP COLUMN "reader_documents_id";
  ALTER TABLE "_homepage_v_rels" DROP COLUMN "reader_documents_id";
  DROP TYPE "public"."enum_regional_communities_blocks_report_chapter_chapter_kind";
  DROP TYPE "public"."enum_regional_communities_blocks_report_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__regional_communities_v_blocks_report_chapter_chapter_kind";
  DROP TYPE "public"."enum__regional_communities_v_blocks_report_2_chapt_1cpmu0i";
  DROP TYPE "public"."enum_special_communities_blocks_report_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_report_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_report_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_report_2_chapte_xd9fwk";`)
}
