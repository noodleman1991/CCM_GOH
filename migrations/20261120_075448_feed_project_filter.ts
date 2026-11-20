import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "regional_communities_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_regional_communities_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "special_communities_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_special_communities_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_projects_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "project_pages_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_project_pages_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "homepage_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_homepage_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_rels" ADD CONSTRAINT "regional_communities_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_rels" ADD CONSTRAINT "_regional_communities_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_projects_id_idx" ON "pages_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_pages_v_rels_projects_id_idx" ON "_pages_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "regional_communities_rels_projects_id_idx" ON "regional_communities_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_regional_communities_v_rels_projects_id_idx" ON "_regional_communities_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "special_communities_rels_projects_id_idx" ON "special_communities_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_special_communities_v_rels_projects_id_idx" ON "_special_communities_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "projects_rels_projects_id_idx" ON "projects_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_projects_v_rels_projects_id_idx" ON "_projects_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "project_pages_rels_projects_id_idx" ON "project_pages_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_project_pages_v_rels_projects_id_idx" ON "_project_pages_v_rels" USING btree ("projects_id","locale");
  CREATE INDEX "homepage_rels_projects_id_idx" ON "homepage_rels" USING btree ("projects_id","locale");
  CREATE INDEX "_homepage_v_rels_projects_id_idx" ON "_homepage_v_rels" USING btree ("projects_id","locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_projects_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_projects_fk";
  
  ALTER TABLE "regional_communities_rels" DROP CONSTRAINT "regional_communities_rels_projects_fk";
  
  ALTER TABLE "_regional_communities_v_rels" DROP CONSTRAINT "_regional_communities_v_rels_projects_fk";
  
  ALTER TABLE "special_communities_rels" DROP CONSTRAINT "special_communities_rels_projects_fk";
  
  ALTER TABLE "_special_communities_v_rels" DROP CONSTRAINT "_special_communities_v_rels_projects_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_projects_fk";
  
  ALTER TABLE "_projects_v_rels" DROP CONSTRAINT "_projects_v_rels_projects_fk";
  
  ALTER TABLE "project_pages_rels" DROP CONSTRAINT "project_pages_rels_projects_fk";
  
  ALTER TABLE "_project_pages_v_rels" DROP CONSTRAINT "_project_pages_v_rels_projects_fk";
  
  ALTER TABLE "homepage_rels" DROP CONSTRAINT "homepage_rels_projects_fk";
  
  ALTER TABLE "_homepage_v_rels" DROP CONSTRAINT "_homepage_v_rels_projects_fk";
  
  DROP INDEX "pages_rels_projects_id_idx";
  DROP INDEX "_pages_v_rels_projects_id_idx";
  DROP INDEX "regional_communities_rels_projects_id_idx";
  DROP INDEX "_regional_communities_v_rels_projects_id_idx";
  DROP INDEX "special_communities_rels_projects_id_idx";
  DROP INDEX "_special_communities_v_rels_projects_id_idx";
  DROP INDEX "projects_rels_projects_id_idx";
  DROP INDEX "_projects_v_rels_projects_id_idx";
  DROP INDEX "project_pages_rels_projects_id_idx";
  DROP INDEX "_project_pages_v_rels_projects_id_idx";
  DROP INDEX "homepage_rels_projects_id_idx";
  DROP INDEX "_homepage_v_rels_projects_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "regional_communities_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_regional_communities_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "special_communities_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_special_communities_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "projects_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_projects_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "project_pages_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_project_pages_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "homepage_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_homepage_v_rels" DROP COLUMN "projects_id";`)
}
