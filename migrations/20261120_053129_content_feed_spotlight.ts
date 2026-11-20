import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum_pages_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__pages_v_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__pages_v_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum_regional_communities_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum_regional_communities_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__regional_communities_v_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__regional_communities_v_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum_homepage_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum_homepage_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__homepage_v_blocks_content_feed_layout" ADD VALUE 'spotlight' BEFORE 'grid';
  ALTER TYPE "public"."enum__homepage_v_blocks_content_feed_2_layout" ADD VALUE 'spotlight' BEFORE 'grid';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_pages_blocks_content_feed_layout";
  CREATE TYPE "public"."enum_pages_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "pages_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_pages_blocks_content_feed_layout";
  ALTER TABLE "pages_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_pages_blocks_content_feed_layout" USING "layout"::"public"."enum_pages_blocks_content_feed_layout";
  ALTER TABLE "pages_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_pages_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum_pages_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "pages_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_pages_blocks_content_feed_2_layout";
  ALTER TABLE "pages_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_pages_blocks_content_feed_2_layout" USING "layout"::"public"."enum_pages_blocks_content_feed_2_layout";
  ALTER TABLE "_pages_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__pages_v_blocks_content_feed_layout";
  CREATE TYPE "public"."enum__pages_v_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_pages_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__pages_v_blocks_content_feed_layout";
  ALTER TABLE "_pages_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__pages_v_blocks_content_feed_layout" USING "layout"::"public"."enum__pages_v_blocks_content_feed_layout";
  ALTER TABLE "_pages_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__pages_v_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum__pages_v_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_pages_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__pages_v_blocks_content_feed_2_layout";
  ALTER TABLE "_pages_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__pages_v_blocks_content_feed_2_layout" USING "layout"::"public"."enum__pages_v_blocks_content_feed_2_layout";
  ALTER TABLE "regional_communities_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "regional_communities_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_regional_communities_blocks_content_feed_layout";
  CREATE TYPE "public"."enum_regional_communities_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "regional_communities_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_regional_communities_blocks_content_feed_layout";
  ALTER TABLE "regional_communities_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_regional_communities_blocks_content_feed_layout" USING "layout"::"public"."enum_regional_communities_blocks_content_feed_layout";
  ALTER TABLE "regional_communities_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "regional_communities_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_regional_communities_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum_regional_communities_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "regional_communities_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_regional_communities_blocks_content_feed_2_layout";
  ALTER TABLE "regional_communities_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_regional_communities_blocks_content_feed_2_layout" USING "layout"::"public"."enum_regional_communities_blocks_content_feed_2_layout";
  ALTER TABLE "_regional_communities_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_regional_communities_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__regional_communities_v_blocks_content_feed_layout";
  CREATE TYPE "public"."enum__regional_communities_v_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_regional_communities_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__regional_communities_v_blocks_content_feed_layout";
  ALTER TABLE "_regional_communities_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__regional_communities_v_blocks_content_feed_layout" USING "layout"::"public"."enum__regional_communities_v_blocks_content_feed_layout";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__regional_communities_v_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum__regional_communities_v_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__regional_communities_v_blocks_content_feed_2_layout";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__regional_communities_v_blocks_content_feed_2_layout" USING "layout"::"public"."enum__regional_communities_v_blocks_content_feed_2_layout";
  ALTER TABLE "homepage_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "homepage_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_homepage_blocks_content_feed_layout";
  CREATE TYPE "public"."enum_homepage_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "homepage_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_homepage_blocks_content_feed_layout";
  ALTER TABLE "homepage_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_homepage_blocks_content_feed_layout" USING "layout"::"public"."enum_homepage_blocks_content_feed_layout";
  ALTER TABLE "homepage_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "homepage_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_homepage_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum_homepage_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "homepage_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_homepage_blocks_content_feed_2_layout";
  ALTER TABLE "homepage_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_homepage_blocks_content_feed_2_layout" USING "layout"::"public"."enum_homepage_blocks_content_feed_2_layout";
  ALTER TABLE "_homepage_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_homepage_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__homepage_v_blocks_content_feed_layout";
  CREATE TYPE "public"."enum__homepage_v_blocks_content_feed_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_homepage_v_blocks_content_feed" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__homepage_v_blocks_content_feed_layout";
  ALTER TABLE "_homepage_v_blocks_content_feed" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__homepage_v_blocks_content_feed_layout" USING "layout"::"public"."enum__homepage_v_blocks_content_feed_layout";
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum__homepage_v_blocks_content_feed_2_layout";
  CREATE TYPE "public"."enum__homepage_v_blocks_content_feed_2_layout" AS ENUM('grid', 'carousel', 'list');
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum__homepage_v_blocks_content_feed_2_layout";
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ALTER COLUMN "layout" SET DATA TYPE "public"."enum__homepage_v_blocks_content_feed_2_layout" USING "layout"::"public"."enum__homepage_v_blocks_content_feed_2_layout";`)
}
