import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_blocks_featured_event" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"event_id" integer NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_selected_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  ALTER TABLE "home" DROP CONSTRAINT "home_featured_event_id_events_id_fk";
  
  DROP INDEX "home_featured_event_idx";
  ALTER TABLE "home_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "home_blocks_featured_event" ADD CONSTRAINT "home_blocks_featured_event_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_featured_event" ADD CONSTRAINT "home_blocks_featured_event_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_selected_events" ADD CONSTRAINT "home_blocks_selected_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_blocks_featured_event_order_idx" ON "home_blocks_featured_event" USING btree ("_order");
  CREATE INDEX "home_blocks_featured_event_parent_id_idx" ON "home_blocks_featured_event" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_featured_event_path_idx" ON "home_blocks_featured_event" USING btree ("_path");
  CREATE INDEX "home_blocks_featured_event_event_idx" ON "home_blocks_featured_event" USING btree ("event_id");
  CREATE INDEX "home_blocks_selected_events_order_idx" ON "home_blocks_selected_events" USING btree ("_order");
  CREATE INDEX "home_blocks_selected_events_parent_id_idx" ON "home_blocks_selected_events" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_selected_events_path_idx" ON "home_blocks_selected_events" USING btree ("_path");
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_rels_events_id_idx" ON "home_rels" USING btree ("events_id");
  ALTER TABLE "home" DROP COLUMN "featured_event_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_blocks_featured_event" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_blocks_selected_events" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "home_blocks_featured_event" CASCADE;
  DROP TABLE "home_blocks_selected_events" CASCADE;
  ALTER TABLE "home_rels" DROP CONSTRAINT "home_rels_events_fk";
  
  DROP INDEX "home_rels_events_id_idx";
  ALTER TABLE "home" ADD COLUMN "featured_event_id" integer;
  ALTER TABLE "home" ADD CONSTRAINT "home_featured_event_id_events_id_fk" FOREIGN KEY ("featured_event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_featured_event_idx" ON "home" USING btree ("featured_event_id");
  ALTER TABLE "home_rels" DROP COLUMN "events_id";`)
}
