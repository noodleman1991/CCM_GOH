import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_community_directory_group" AS ENUM('regional', 'shared');
  CREATE TYPE "public"."enum_pages_blocks_community_directory_2_group" AS ENUM('regional', 'shared');
  CREATE TYPE "public"."enum__pages_v_blocks_community_directory_group" AS ENUM('regional', 'shared');
  CREATE TYPE "public"."enum__pages_v_blocks_community_directory_2_group" AS ENUM('regional', 'shared');
  CREATE TABLE "pages_blocks_community_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" "enum_pages_blocks_community_directory_group" DEFAULT 'regional',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_community_directory_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_community_directory_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" "enum_pages_blocks_community_directory_2_group" DEFAULT 'regional',
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_community_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" "enum__pages_v_blocks_community_directory_group" DEFAULT 'regional',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_community_directory_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_community_directory_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" "enum__pages_v_blocks_community_directory_2_group" DEFAULT 'regional',
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_community_directory" ADD CONSTRAINT "pages_blocks_community_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_community_directory_locales" ADD CONSTRAINT "pages_blocks_community_directory_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_community_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_community_directory_2" ADD CONSTRAINT "pages_blocks_community_directory_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_community_directory" ADD CONSTRAINT "_pages_v_blocks_community_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_community_directory_locales" ADD CONSTRAINT "_pages_v_blocks_community_directory_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_community_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_community_directory_2" ADD CONSTRAINT "_pages_v_blocks_community_directory_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_community_directory_order_idx" ON "pages_blocks_community_directory" USING btree ("_order");
  CREATE INDEX "pages_blocks_community_directory_parent_id_idx" ON "pages_blocks_community_directory" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_community_directory_path_idx" ON "pages_blocks_community_directory" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_community_directory_locales_locale_parent_id_un" ON "pages_blocks_community_directory_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_community_directory_2_order_idx" ON "pages_blocks_community_directory_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_community_directory_2_parent_id_idx" ON "pages_blocks_community_directory_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_community_directory_2_path_idx" ON "pages_blocks_community_directory_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_community_directory_2_locale_idx" ON "pages_blocks_community_directory_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_community_directory_order_idx" ON "_pages_v_blocks_community_directory" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_community_directory_parent_id_idx" ON "_pages_v_blocks_community_directory" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_community_directory_path_idx" ON "_pages_v_blocks_community_directory" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_community_directory_locales_locale_parent_id" ON "_pages_v_blocks_community_directory_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_community_directory_2_order_idx" ON "_pages_v_blocks_community_directory_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_community_directory_2_parent_id_idx" ON "_pages_v_blocks_community_directory_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_community_directory_2_path_idx" ON "_pages_v_blocks_community_directory_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_community_directory_2_locale_idx" ON "_pages_v_blocks_community_directory_2" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_community_directory" CASCADE;
  DROP TABLE "pages_blocks_community_directory_locales" CASCADE;
  DROP TABLE "pages_blocks_community_directory_2" CASCADE;
  DROP TABLE "_pages_v_blocks_community_directory" CASCADE;
  DROP TABLE "_pages_v_blocks_community_directory_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_community_directory_2" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_community_directory_group";
  DROP TYPE "public"."enum_pages_blocks_community_directory_2_group";
  DROP TYPE "public"."enum__pages_v_blocks_community_directory_group";
  DROP TYPE "public"."enum__pages_v_blocks_community_directory_2_group";`)
}
