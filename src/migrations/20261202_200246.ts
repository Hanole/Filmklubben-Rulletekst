import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_events_age_limit" AS ENUM('0', '6', '9', '12', '15', '18');
  CREATE TYPE "public"."enum__events_v_version_age_limit" AS ENUM('0', '6', '9', '12', '15', '18');
  ALTER TABLE "events" ADD COLUMN "teaser" varchar;
  ALTER TABLE "events" ADD COLUMN "age_limit" "enum_events_age_limit";
  ALTER TABLE "_events_v" ADD COLUMN "version_teaser" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_age_limit" "enum__events_v_version_age_limit";
  ALTER TABLE "registrations" ADD COLUMN "age" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events" DROP COLUMN "teaser";
  ALTER TABLE "events" DROP COLUMN "age_limit";
  ALTER TABLE "_events_v" DROP COLUMN "version_teaser";
  ALTER TABLE "_events_v" DROP COLUMN "version_age_limit";
  ALTER TABLE "registrations" DROP COLUMN "age";
  DROP TYPE "public"."enum_events_age_limit";
  DROP TYPE "public"."enum__events_v_version_age_limit";`)
}
