import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_atlas_embed_2_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_atlas_embed_2_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_atlas_embed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_atlas_embed" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_atlas_embed" ADD COLUMN "intro" varchar;
  ALTER TABLE "pages_blocks_atlas_embed" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_pages_v_blocks_atlas_embed" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_atlas_embed" ADD COLUMN "intro" varchar;
  ALTER TABLE "_pages_v_blocks_atlas_embed" ADD COLUMN "link_label" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" ADD COLUMN "link_label" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" ADD COLUMN "link_label" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "special_communities_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "projects_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "projects_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "projects_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "project_pages_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "project_pages_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "project_pages_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "homepage_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "homepage_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "homepage_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" ADD COLUMN "heading" varchar;
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" ADD COLUMN "intro" varchar;
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" ADD COLUMN "link_label" varchar;
  ALTER TABLE "pages_blocks_atlas_embed_2_locales" ADD CONSTRAINT "pages_blocks_atlas_embed_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_atlas_embed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_atlas_embed_2_locales" ADD CONSTRAINT "_pages_v_blocks_atlas_embed_2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_atlas_embed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_atlas_embed_locales" ADD CONSTRAINT "projects_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_atlas_embed_locales" ADD CONSTRAINT "_projects_v_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_atlas_embed_locales" ADD CONSTRAINT "project_pages_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_locales" ADD CONSTRAINT "_project_pages_v_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_atlas_embed_locales" ADD CONSTRAINT "homepage_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_atlas_embed_locales" ADD CONSTRAINT "_homepage_v_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_atlas_embed_2_locales_locale_parent_id_unique" ON "pages_blocks_atlas_embed_2_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_atlas_embed_2_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_atlas_embed_2_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_atlas_embed_locales_locale_parent_id_unique" ON "projects_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_atlas_embed_locales_locale_parent_id_uniq" ON "_projects_v_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_atlas_embed_locales_locale_parent_id_un" ON "project_pages_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_atlas_embed_locales_locale_parent_id" ON "_project_pages_v_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_atlas_embed_locales_locale_parent_id_unique" ON "homepage_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_atlas_embed_locales_locale_parent_id_uniq" ON "_homepage_v_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_atlas_embed_2_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_atlas_embed_2_locales" CASCADE;
  DROP TABLE "projects_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "project_pages_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "homepage_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_atlas_embed_locales" CASCADE;
  ALTER TABLE "pages_blocks_atlas_embed" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_atlas_embed" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_atlas_embed" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_atlas_embed" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_atlas_embed" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_atlas_embed" DROP COLUMN "link_label";
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" DROP COLUMN "heading";
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" DROP COLUMN "intro";
  ALTER TABLE "regional_communities_blocks_atlas_embed_locales" DROP COLUMN "link_label";
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "regional_communities_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" DROP COLUMN "heading";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" DROP COLUMN "intro";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_locales" DROP COLUMN "link_label";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "_regional_communities_v_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" DROP COLUMN "heading";
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" DROP COLUMN "intro";
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" DROP COLUMN "link_label";
  ALTER TABLE "special_communities_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "special_communities_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "special_communities_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" DROP COLUMN "heading";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" DROP COLUMN "intro";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" DROP COLUMN "link_label";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "projects_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "projects_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "project_pages_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "project_pages_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "project_pages_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "homepage_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "homepage_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "homepage_blocks_atlas_embed_2" DROP COLUMN "link_label";
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" DROP COLUMN "heading";
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" DROP COLUMN "intro";
  ALTER TABLE "_homepage_v_blocks_atlas_embed_2" DROP COLUMN "link_label";`)
}
