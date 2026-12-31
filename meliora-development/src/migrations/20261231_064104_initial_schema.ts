import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en');
  CREATE TYPE "public"."enum_users_role" AS ENUM('student', 'operator');
  CREATE TYPE "public"."enum__users_v_version_role" AS ENUM('student', 'operator');
  CREATE TYPE "public"."enum_workstations_status" AS ENUM('available', 'maintenance', 'offline');
  CREATE TYPE "public"."enum__workstations_v_version_status" AS ENUM('available', 'maintenance', 'offline');
  CREATE TYPE "public"."enum_lab_projects_category" AS ENUM('Computer Vision', 'Machine Learning', 'Natural Language Processing', 'Data Science', 'Other');
  CREATE TYPE "public"."enum__lab_projects_v_version_category" AS ENUM('Computer Vision', 'Machine Learning', 'Natural Language Processing', 'Data Science', 'Other');
  CREATE TYPE "public"."enum_lab_bookings_type" AS ENUM('individual', 'group');
  CREATE TYPE "public"."enum_lab_bookings_status" AS ENUM('pending', 'confirmed', 'active', 'completed', 'cancelled', 'rejected');
  CREATE TYPE "public"."enum__lab_bookings_v_version_type" AS ENUM('individual', 'group');
  CREATE TYPE "public"."enum__lab_bookings_v_version_status" AS ENUM('pending', 'confirmed', 'active', 'completed', 'cancelled', 'rejected');
  CREATE TYPE "public"."enum_lab_reports_category" AS ENUM('hardware', 'software', 'qr', 'other');
  CREATE TYPE "public"."enum_lab_reports_priority" AS ENUM('low', 'normal', 'high');
  CREATE TYPE "public"."enum_lab_reports_status" AS ENUM('submitted', 'in-review', 'resolved');
  CREATE TYPE "public"."enum__lab_reports_v_version_category" AS ENUM('hardware', 'software', 'qr', 'other');
  CREATE TYPE "public"."enum__lab_reports_v_version_priority" AS ENUM('low', 'normal', 'high');
  CREATE TYPE "public"."enum__lab_reports_v_version_status" AS ENUM('submitted', 'in-review', 'resolved');
  CREATE TYPE "public"."enum_lab_waiting_status" AS ENUM('waiting', 'offered', 'removed');
  CREATE TYPE "public"."enum__lab_waiting_v_version_status" AS ENUM('waiting', 'offered', 'removed');
  CREATE TYPE "public"."enum_lab_sessions_status" AS ENUM('scheduled', 'active', 'completed', 'aborted');
  CREATE TYPE "public"."enum__lab_sessions_v_version_status" AS ENUM('scheduled', 'active', 'completed', 'aborted');
  CREATE TYPE "public"."enum_lab_maintenance_status" AS ENUM('open', 'in-progress', 'resolved');
  CREATE TYPE "public"."enum__lab_maintenance_v_version_status" AS ENUM('open', 'in-progress', 'resolved');
  CREATE TYPE "public"."enum_lab_notifications_type" AS ENUM('info', 'booking', 'waiting', 'maintenance', 'report');
  CREATE TYPE "public"."enum__lab_notifications_v_version_type" AS ENUM('info', 'booking', 'waiting', 'maintenance', 'report');
  CREATE TYPE "public"."enum_lab_appropriate_use_severity" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "public"."enum_lab_appropriate_use_status" AS ENUM('open', 'investigating', 'resolved');
  CREATE TYPE "public"."enum__lab_appropriate_use_v_version_severity" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "public"."enum__lab_appropriate_use_v_version_status" AS ENUM('open', 'investigating', 'resolved');
  CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TABLE "admins_sessions" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "created_at" timestamp(3) with time zone,
      "expires_at" timestamp(3) with time zone NOT NULL,
      "refresh_count" numeric,
      "refreshed_at" timestamp(3) with time zone,
      "label" varchar,
      "type" varchar,
      "metadata" jsonb
  );

  CREATE TABLE "admins" (
      "id" serial PRIMARY KEY NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "email" varchar NOT NULL,
      "reset_password_token" varchar,
      "reset_password_expiration" timestamp(3) with time zone,
      "salt" varchar,
      "hash" varchar,
      "reset_password_requested_at" timestamp(3) with time zone,
      "login_attempts" numeric DEFAULT 0,
      "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "admins_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "media" (
      "id" serial PRIMARY KEY NOT NULL,
      "alt" varchar NOT NULL,
      "_h_folders_id" integer,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "url" varchar,
      "thumbnail_u_r_l" varchar,
      "filename" varchar,
      "mime_type" varchar,
      "filesize" numeric,
      "width" numeric,
      "height" numeric,
      "_stored" boolean,
      "_transforms" jsonb,
      "original_filename" varchar,
      "original_url" varchar,
      "original_mime_type" varchar,
      "original_filesize" numeric,
      "original_width" numeric,
      "original_height" numeric,
      "original_prefix" varchar,
      "original__objectkey" varchar,
      "original__stored" boolean,
      "focal_x" numeric,
      "focal_y" numeric
  );

  CREATE TABLE "media_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "tags_id" integer,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_media_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_alt" varchar NOT NULL,
      "version__h_folders_id" integer,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "version_url" varchar,
      "version_thumbnail_u_r_l" varchar,
      "version_filename" varchar,
      "version_mime_type" varchar,
      "version_filesize" numeric,
      "version_width" numeric,
      "version_height" numeric,
      "version__stored" boolean,
      "version__transforms" jsonb,
      "version_original_filename" varchar,
      "version_original_url" varchar,
      "version_original_mime_type" varchar,
      "version_original_filesize" numeric,
      "version_original_width" numeric,
      "version_original_height" numeric,
      "version_original_prefix" varchar,
      "version_original__objectkey" varchar,
      "version_original__stored" boolean,
      "version_focal_x" numeric,
      "version_focal_y" numeric,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_media_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "tags_id" integer,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "folders" (
      "id" serial PRIMARY KEY NOT NULL,
      "_h_folders_id" integer,
      "name" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "folders_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_folders_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version__h_folders_id" integer,
      "version_name" varchar NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_folders_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "tags" (
      "id" serial PRIMARY KEY NOT NULL,
      "_h_tags_id" integer,
      "name" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "tags_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_tags_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version__h_tags_id" integer,
      "version_name" varchar NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_tags_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "users_sessions" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "created_at" timestamp(3) with time zone,
      "expires_at" timestamp(3) with time zone NOT NULL,
      "refresh_count" numeric,
      "refreshed_at" timestamp(3) with time zone,
      "label" varchar,
      "type" varchar,
      "metadata" jsonb
  );

  CREATE TABLE "users" (
      "id" serial PRIMARY KEY NOT NULL,
      "name" varchar NOT NULL,
      "usn" varchar,
      "role" "enum_users_role" DEFAULT 'student' NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "email" varchar NOT NULL,
      "reset_password_token" varchar,
      "reset_password_expiration" timestamp(3) with time zone,
      "salt" varchar,
      "hash" varchar,
      "reset_password_requested_at" timestamp(3) with time zone,
      "login_attempts" numeric DEFAULT 0,
      "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "users_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_users_v_version_sessions" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "_uuid" varchar NOT NULL,
      "created_at" timestamp(3) with time zone,
      "expires_at" timestamp(3) with time zone NOT NULL,
      "refresh_count" numeric,
      "refreshed_at" timestamp(3) with time zone,
      "label" varchar,
      "type" varchar,
      "metadata" jsonb
  );

  CREATE TABLE "_users_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_name" varchar NOT NULL,
      "version_usn" varchar,
      "version_role" "enum__users_v_version_role" DEFAULT 'student' NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "version_email" varchar NOT NULL,
      "version_reset_password_token" varchar,
      "version_reset_password_expiration" timestamp(3) with time zone,
      "version_salt" varchar,
      "version_hash" varchar,
      "version_reset_password_requested_at" timestamp(3) with time zone,
      "version_login_attempts" numeric DEFAULT 0,
      "version_lock_until" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_users_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "workstations" (
      "id" serial PRIMARY KEY NOT NULL,
      "code" varchar NOT NULL,
      "lab" varchar DEFAULT 'AI Laboratory' NOT NULL,
      "specifications" varchar NOT NULL,
      "status" "enum_workstations_status" DEFAULT 'available' NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "workstations_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_workstations_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_code" varchar NOT NULL,
      "version_lab" varchar DEFAULT 'AI Laboratory' NOT NULL,
      "version_specifications" varchar NOT NULL,
      "version_status" "enum__workstations_v_version_status" DEFAULT 'available' NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_workstations_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_projects" (
      "id" serial PRIMARY KEY NOT NULL,
      "owner_id" integer NOT NULL,
      "title" varchar NOT NULL,
      "category" "enum_lab_projects_category" DEFAULT 'Other',
      "description" varchar NOT NULL,
      "deadline" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_projects_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_projects_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_owner_id" integer NOT NULL,
      "version_title" varchar NOT NULL,
      "version_category" "enum__lab_projects_v_version_category" DEFAULT 'Other',
      "version_description" varchar NOT NULL,
      "version_deadline" varchar NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_projects_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_bookings" (
      "id" serial PRIMARY KEY NOT NULL,
      "owner_id" integer NOT NULL,
      "workstation_id" integer NOT NULL,
      "project_id" integer NOT NULL,
      "reference" varchar NOT NULL,
      "slot_key" varchar NOT NULL,
      "day" varchar NOT NULL,
      "start" varchar NOT NULL,
      "minutes" numeric NOT NULL,
      "purpose" varchar NOT NULL,
      "type" "enum_lab_bookings_type" DEFAULT 'individual' NOT NULL,
      "status" "enum_lab_bookings_status" DEFAULT 'pending' NOT NULL,
      "reason" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_bookings_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_bookings_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_owner_id" integer NOT NULL,
      "version_workstation_id" integer NOT NULL,
      "version_project_id" integer NOT NULL,
      "version_reference" varchar NOT NULL,
      "version_slot_key" varchar NOT NULL,
      "version_day" varchar NOT NULL,
      "version_start" varchar NOT NULL,
      "version_minutes" numeric NOT NULL,
      "version_purpose" varchar NOT NULL,
      "version_type" "enum__lab_bookings_v_version_type" DEFAULT 'individual' NOT NULL,
      "version_status" "enum__lab_bookings_v_version_status" DEFAULT 'pending' NOT NULL,
      "version_reason" varchar,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_bookings_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_reports" (
      "id" serial PRIMARY KEY NOT NULL,
      "owner_id" integer NOT NULL,
      "workstation_id" integer,
      "title" varchar NOT NULL,
      "description" varchar NOT NULL,
      "category" "enum_lab_reports_category" NOT NULL,
      "priority" "enum_lab_reports_priority" DEFAULT 'normal' NOT NULL,
      "status" "enum_lab_reports_status" DEFAULT 'submitted' NOT NULL,
      "response" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_reports_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_reports_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_owner_id" integer NOT NULL,
      "version_workstation_id" integer,
      "version_title" varchar NOT NULL,
      "version_description" varchar NOT NULL,
      "version_category" "enum__lab_reports_v_version_category" NOT NULL,
      "version_priority" "enum__lab_reports_v_version_priority" DEFAULT 'normal' NOT NULL,
      "version_status" "enum__lab_reports_v_version_status" DEFAULT 'submitted' NOT NULL,
      "version_response" varchar,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_reports_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_waiting" (
      "id" serial PRIMARY KEY NOT NULL,
      "owner_id" integer NOT NULL,
      "workstation_id" integer NOT NULL,
      "project_id" integer NOT NULL,
      "day" varchar NOT NULL,
      "start" varchar NOT NULL,
      "deadline" varchar NOT NULL,
      "status" "enum_lab_waiting_status" DEFAULT 'waiting' NOT NULL,
      "queue_key" varchar NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_waiting_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_waiting_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_owner_id" integer NOT NULL,
      "version_workstation_id" integer NOT NULL,
      "version_project_id" integer NOT NULL,
      "version_day" varchar NOT NULL,
      "version_start" varchar NOT NULL,
      "version_deadline" varchar NOT NULL,
      "version_status" "enum__lab_waiting_v_version_status" DEFAULT 'waiting' NOT NULL,
      "version_queue_key" varchar NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_waiting_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_sessions" (
      "id" serial PRIMARY KEY NOT NULL,
      "booking_id" integer NOT NULL,
      "owner_id" integer NOT NULL,
      "workstation_id" integer NOT NULL,
      "reference" varchar NOT NULL,
      "check_in_at" timestamp(3) with time zone,
      "check_out_at" timestamp(3) with time zone,
      "status" "enum_lab_sessions_status" DEFAULT 'scheduled' NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_sessions_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_sessions_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_booking_id" integer NOT NULL,
      "version_owner_id" integer NOT NULL,
      "version_workstation_id" integer NOT NULL,
      "version_reference" varchar NOT NULL,
      "version_check_in_at" timestamp(3) with time zone,
      "version_check_out_at" timestamp(3) with time zone,
      "version_status" "enum__lab_sessions_v_version_status" DEFAULT 'scheduled' NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_sessions_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_maintenance" (
      "id" serial PRIMARY KEY NOT NULL,
      "workstation_id" integer NOT NULL,
      "title" varchar NOT NULL,
      "description" varchar NOT NULL,
      "status" "enum_lab_maintenance_status" DEFAULT 'open' NOT NULL,
      "started_at" timestamp(3) with time zone NOT NULL,
      "resolved_at" timestamp(3) with time zone,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_maintenance_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_maintenance_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_workstation_id" integer NOT NULL,
      "version_title" varchar NOT NULL,
      "version_description" varchar NOT NULL,
      "version_status" "enum__lab_maintenance_v_version_status" DEFAULT 'open' NOT NULL,
      "version_started_at" timestamp(3) with time zone NOT NULL,
      "version_resolved_at" timestamp(3) with time zone,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_maintenance_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_notifications" (
      "id" serial PRIMARY KEY NOT NULL,
      "recipient_id" integer NOT NULL,
      "title" varchar NOT NULL,
      "message" varchar NOT NULL,
      "type" "enum_lab_notifications_type" DEFAULT 'info' NOT NULL,
      "read_at" timestamp(3) with time zone,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_notifications_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_notifications_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_recipient_id" integer NOT NULL,
      "version_title" varchar NOT NULL,
      "version_message" varchar NOT NULL,
      "version_type" "enum__lab_notifications_v_version_type" DEFAULT 'info' NOT NULL,
      "version_read_at" timestamp(3) with time zone,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_notifications_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_appropriate_use" (
      "id" serial PRIMARY KEY NOT NULL,
      "booking_id" integer,
      "owner_id" integer,
      "workstation_id" integer,
      "title" varchar NOT NULL,
      "description" varchar NOT NULL,
      "severity" "enum_lab_appropriate_use_severity" DEFAULT 'medium' NOT NULL,
      "status" "enum_lab_appropriate_use_status" DEFAULT 'open' NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_appropriate_use_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "_lab_appropriate_use_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_booking_id" integer,
      "version_owner_id" integer,
      "version_workstation_id" integer,
      "version_title" varchar NOT NULL,
      "version_description" varchar NOT NULL,
      "version_severity" "enum__lab_appropriate_use_v_version_severity" DEFAULT 'medium' NOT NULL,
      "version_status" "enum__lab_appropriate_use_v_version_status" DEFAULT 'open' NOT NULL,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_appropriate_use_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "lab_audit" (
      "id" serial PRIMARY KEY NOT NULL,
      "action" varchar NOT NULL,
      "resource" varchar NOT NULL,
      "resource_id" varchar NOT NULL,
      "details" jsonb,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "lab_audit_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "users_id" integer,
      "admins_id" integer
  );

  CREATE TABLE "_lab_audit_v" (
      "id" serial PRIMARY KEY NOT NULL,
      "parent_id" integer,
      "version_action" varchar NOT NULL,
      "version_resource" varchar NOT NULL,
      "version_resource_id" varchar NOT NULL,
      "version_details" jsonb,
      "version_updated_at" timestamp(3) with time zone,
      "version_created_at" timestamp(3) with time zone,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_lab_audit_v_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "users_id" integer,
      "admins_id" integer
  );

  CREATE TABLE "payload_kv" (
      "id" serial PRIMARY KEY NOT NULL,
      "key" varchar NOT NULL,
      "data" jsonb NOT NULL
  );

  CREATE TABLE "payload_locked_documents" (
      "id" serial PRIMARY KEY NOT NULL,
      "global_slug" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "media_id" integer,
      "folders_id" integer,
      "tags_id" integer,
      "users_id" integer,
      "workstations_id" integer,
      "lab_projects_id" integer,
      "lab_bookings_id" integer,
      "lab_reports_id" integer,
      "lab_waiting_id" integer,
      "lab_sessions_id" integer,
      "lab_maintenance_id" integer,
      "lab_notifications_id" integer,
      "lab_appropriate_use_id" integer,
      "lab_audit_id" integer
  );

  CREATE TABLE "payload_preferences" (
      "id" serial PRIMARY KEY NOT NULL,
      "key" varchar,
      "value" jsonb,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_preferences_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  CREATE TABLE "payload_migrations" (
      "id" serial PRIMARY KEY NOT NULL,
      "name" varchar,
      "batch" numeric,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_llm_instructions" (
      "id" varchar PRIMARY KEY NOT NULL,
      "entity_slug" varchar NOT NULL,
      "entity_type" "enum_payload_llm_instructions_entity_type" NOT NULL,
      "additional_instructions" jsonb,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_llm_instructions_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" varchar NOT NULL,
      "path" varchar NOT NULL,
      "admins_id" integer,
      "users_id" integer
  );

  ALTER TABLE "admins_sessions" ADD CONSTRAINT "admins_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_media_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders" ADD CONSTRAINT "folders__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_parent_id_folders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_folders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags" ADD CONSTRAINT "tags__h_tags_id_tags_id_fk" FOREIGN KEY ("_h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_parent_id_tags_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_version__h_tags_id_tags_id_fk" FOREIGN KEY ("version__h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_version_sessions" ADD CONSTRAINT "_users_v_version_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_users_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v" ADD CONSTRAINT "_users_v_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_users_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "workstations_rels" ADD CONSTRAINT "workstations_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."workstations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "workstations_rels" ADD CONSTRAINT "workstations_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "workstations_rels" ADD CONSTRAINT "workstations_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_workstations_v" ADD CONSTRAINT "_workstations_v_parent_id_workstations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_workstations_v_rels" ADD CONSTRAINT "_workstations_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_workstations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_workstations_v_rels" ADD CONSTRAINT "_workstations_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_workstations_v_rels" ADD CONSTRAINT "_workstations_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_projects" ADD CONSTRAINT "lab_projects_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_projects_rels" ADD CONSTRAINT "lab_projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_projects_rels" ADD CONSTRAINT "lab_projects_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_projects_rels" ADD CONSTRAINT "lab_projects_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_projects_v" ADD CONSTRAINT "_lab_projects_v_parent_id_lab_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_projects_v" ADD CONSTRAINT "_lab_projects_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_projects_v_rels" ADD CONSTRAINT "_lab_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_projects_v_rels" ADD CONSTRAINT "_lab_projects_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_projects_v_rels" ADD CONSTRAINT "_lab_projects_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_bookings" ADD CONSTRAINT "lab_bookings_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_bookings" ADD CONSTRAINT "lab_bookings_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_bookings" ADD CONSTRAINT "lab_bookings_project_id_lab_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."lab_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_bookings_rels" ADD CONSTRAINT "lab_bookings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_bookings_rels" ADD CONSTRAINT "lab_bookings_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_bookings_rels" ADD CONSTRAINT "lab_bookings_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v" ADD CONSTRAINT "_lab_bookings_v_parent_id_lab_bookings_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v" ADD CONSTRAINT "_lab_bookings_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v" ADD CONSTRAINT "_lab_bookings_v_version_workstation_id_workstations_id_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v" ADD CONSTRAINT "_lab_bookings_v_version_project_id_lab_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."lab_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v_rels" ADD CONSTRAINT "_lab_bookings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_bookings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v_rels" ADD CONSTRAINT "_lab_bookings_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_bookings_v_rels" ADD CONSTRAINT "_lab_bookings_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_reports" ADD CONSTRAINT "lab_reports_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_reports" ADD CONSTRAINT "lab_reports_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_reports_rels" ADD CONSTRAINT "lab_reports_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_reports_rels" ADD CONSTRAINT "lab_reports_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_reports_rels" ADD CONSTRAINT "lab_reports_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_reports_v" ADD CONSTRAINT "_lab_reports_v_parent_id_lab_reports_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_reports"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_reports_v" ADD CONSTRAINT "_lab_reports_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_reports_v" ADD CONSTRAINT "_lab_reports_v_version_workstation_id_workstations_id_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_reports_v_rels" ADD CONSTRAINT "_lab_reports_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_reports_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_reports_v_rels" ADD CONSTRAINT "_lab_reports_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_reports_v_rels" ADD CONSTRAINT "_lab_reports_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_waiting" ADD CONSTRAINT "lab_waiting_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_waiting" ADD CONSTRAINT "lab_waiting_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_waiting" ADD CONSTRAINT "lab_waiting_project_id_lab_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."lab_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_waiting_rels" ADD CONSTRAINT "lab_waiting_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_waiting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_waiting_rels" ADD CONSTRAINT "lab_waiting_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_waiting_rels" ADD CONSTRAINT "lab_waiting_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v" ADD CONSTRAINT "_lab_waiting_v_parent_id_lab_waiting_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_waiting"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v" ADD CONSTRAINT "_lab_waiting_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v" ADD CONSTRAINT "_lab_waiting_v_version_workstation_id_workstations_id_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v" ADD CONSTRAINT "_lab_waiting_v_version_project_id_lab_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."lab_projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v_rels" ADD CONSTRAINT "_lab_waiting_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_waiting_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v_rels" ADD CONSTRAINT "_lab_waiting_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_waiting_v_rels" ADD CONSTRAINT "_lab_waiting_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_sessions" ADD CONSTRAINT "lab_sessions_booking_id_lab_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."lab_bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_sessions" ADD CONSTRAINT "lab_sessions_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_sessions" ADD CONSTRAINT "lab_sessions_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_sessions_rels" ADD CONSTRAINT "lab_sessions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_sessions_rels" ADD CONSTRAINT "lab_sessions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_sessions_rels" ADD CONSTRAINT "lab_sessions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v" ADD CONSTRAINT "_lab_sessions_v_parent_id_lab_sessions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_sessions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v" ADD CONSTRAINT "_lab_sessions_v_version_booking_id_lab_bookings_id_fk" FOREIGN KEY ("version_booking_id") REFERENCES "public"."lab_bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v" ADD CONSTRAINT "_lab_sessions_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v" ADD CONSTRAINT "_lab_sessions_v_version_workstation_id_workstations_id_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v_rels" ADD CONSTRAINT "_lab_sessions_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_sessions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v_rels" ADD CONSTRAINT "_lab_sessions_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_sessions_v_rels" ADD CONSTRAINT "_lab_sessions_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_maintenance" ADD CONSTRAINT "lab_maintenance_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_maintenance_rels" ADD CONSTRAINT "lab_maintenance_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_maintenance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_maintenance_rels" ADD CONSTRAINT "lab_maintenance_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_maintenance_rels" ADD CONSTRAINT "lab_maintenance_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_maintenance_v" ADD CONSTRAINT "_lab_maintenance_v_parent_id_lab_maintenance_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_maintenance"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_maintenance_v" ADD CONSTRAINT "_lab_maintenance_v_version_workstation_id_workstations_id_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_maintenance_v_rels" ADD CONSTRAINT "_lab_maintenance_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_maintenance_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_maintenance_v_rels" ADD CONSTRAINT "_lab_maintenance_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_maintenance_v_rels" ADD CONSTRAINT "_lab_maintenance_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_notifications" ADD CONSTRAINT "lab_notifications_recipient_id_users_id_fk" FOREIGN KEY ("recipient_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_notifications_rels" ADD CONSTRAINT "lab_notifications_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_notifications_rels" ADD CONSTRAINT "lab_notifications_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_notifications_rels" ADD CONSTRAINT "lab_notifications_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_notifications_v" ADD CONSTRAINT "_lab_notifications_v_parent_id_lab_notifications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_notifications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_notifications_v" ADD CONSTRAINT "_lab_notifications_v_version_recipient_id_users_id_fk" FOREIGN KEY ("version_recipient_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_notifications_v_rels" ADD CONSTRAINT "_lab_notifications_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_notifications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_notifications_v_rels" ADD CONSTRAINT "_lab_notifications_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_notifications_v_rels" ADD CONSTRAINT "_lab_notifications_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use" ADD CONSTRAINT "lab_appropriate_use_booking_id_lab_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."lab_bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use" ADD CONSTRAINT "lab_appropriate_use_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use" ADD CONSTRAINT "lab_appropriate_use_workstation_id_workstations_id_fk" FOREIGN KEY ("workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use_rels" ADD CONSTRAINT "lab_appropriate_use_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_appropriate_use"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use_rels" ADD CONSTRAINT "lab_appropriate_use_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_appropriate_use_rels" ADD CONSTRAINT "lab_appropriate_use_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v" ADD CONSTRAINT "_lab_appropriate_use_v_parent_id_lab_appropriate_use_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_appropriate_use"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v" ADD CONSTRAINT "_lab_appropriate_use_v_version_booking_id_lab_bookings_id_fk" FOREIGN KEY ("version_booking_id") REFERENCES "public"."lab_bookings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v" ADD CONSTRAINT "_lab_appropriate_use_v_version_owner_id_users_id_fk" FOREIGN KEY ("version_owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v" ADD CONSTRAINT "_lab_appropriate_use_v_version_workstation_id_works_4cbbed60_fk" FOREIGN KEY ("version_workstation_id") REFERENCES "public"."workstations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v_rels" ADD CONSTRAINT "_lab_appropriate_use_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_appropriate_use_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v_rels" ADD CONSTRAINT "_lab_appropriate_use_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_appropriate_use_v_rels" ADD CONSTRAINT "_lab_appropriate_use_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_audit_rels" ADD CONSTRAINT "lab_audit_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_audit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_audit_rels" ADD CONSTRAINT "lab_audit_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_audit_rels" ADD CONSTRAINT "lab_audit_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_audit_v" ADD CONSTRAINT "_lab_audit_v_parent_id_lab_audit_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."lab_audit"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_audit_v_rels" ADD CONSTRAINT "_lab_audit_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_lab_audit_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_audit_v_rels" ADD CONSTRAINT "_lab_audit_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_audit_v_rels" ADD CONSTRAINT "_lab_audit_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_folders_fk" FOREIGN KEY ("folders_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_workstations_fk" FOREIGN KEY ("workstations_id") REFERENCES "public"."workstations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_projects_fk" FOREIGN KEY ("lab_projects_id") REFERENCES "public"."lab_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_bookings_fk" FOREIGN KEY ("lab_bookings_id") REFERENCES "public"."lab_bookings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_reports_fk" FOREIGN KEY ("lab_reports_id") REFERENCES "public"."lab_reports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_waiting_fk" FOREIGN KEY ("lab_waiting_id") REFERENCES "public"."lab_waiting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_sessions_fk" FOREIGN KEY ("lab_sessions_id") REFERENCES "public"."lab_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_maintenance_fk" FOREIGN KEY ("lab_maintenance_id") REFERENCES "public"."lab_maintenance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_notifications_fk" FOREIGN KEY ("lab_notifications_id") REFERENCES "public"."lab_notifications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_appropriate_use_fk" FOREIGN KEY ("lab_appropriate_use_id") REFERENCES "public"."lab_appropriate_use"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lab_audit_fk" FOREIGN KEY ("lab_audit_id") REFERENCES "public"."lab_audit"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "admins_sessions_order_idx" ON "admins_sessions" USING btree ("_order");
  CREATE INDEX "admins_sessions_parent_id_idx" ON "admins_sessions" USING btree ("_parent_id");
  CREATE INDEX "admins_updated_at_idx" ON "admins" USING btree ("updated_at");
  CREATE INDEX "admins_created_at_idx" ON "admins" USING btree ("created_at");
  CREATE UNIQUE INDEX "admins_email_idx" ON "admins" USING btree ("email");
  CREATE INDEX "admins_rels_order_idx" ON "admins_rels" USING btree ("order");
  CREATE INDEX "admins_rels_parent_idx" ON "admins_rels" USING btree ("parent_id");
  CREATE INDEX "admins_rels_path_idx" ON "admins_rels" USING btree ("path");
  CREATE INDEX "admins_rels_admins_id_idx" ON "admins_rels" USING btree ("admins_id");
  CREATE INDEX "admins_rels_users_id_idx" ON "admins_rels" USING btree ("users_id");
  CREATE INDEX "media__h_folders_idx" ON "media" USING btree ("_h_folders_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_original_original_filename_idx" ON "media" USING btree ("original_filename");
  CREATE INDEX "media_rels_order_idx" ON "media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "media_rels" USING btree ("path");
  CREATE INDEX "media_rels_tags_id_idx" ON "media_rels" USING btree ("tags_id");
  CREATE INDEX "media_rels_admins_id_idx" ON "media_rels" USING btree ("admins_id");
  CREATE INDEX "media_rels_users_id_idx" ON "media_rels" USING btree ("users_id");
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version__h_folders_idx" ON "_media_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_version_original_version_original_filename_idx" ON "_media_v" USING btree ("version_original_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_rels_order_idx" ON "_media_v_rels" USING btree ("order");
  CREATE INDEX "_media_v_rels_parent_idx" ON "_media_v_rels" USING btree ("parent_id");
  CREATE INDEX "_media_v_rels_path_idx" ON "_media_v_rels" USING btree ("path");
  CREATE INDEX "_media_v_rels_tags_id_idx" ON "_media_v_rels" USING btree ("tags_id");
  CREATE INDEX "_media_v_rels_admins_id_idx" ON "_media_v_rels" USING btree ("admins_id");
  CREATE INDEX "_media_v_rels_users_id_idx" ON "_media_v_rels" USING btree ("users_id");
  CREATE INDEX "folders__h_folders_idx" ON "folders" USING btree ("_h_folders_id");
  CREATE INDEX "folders_updated_at_idx" ON "folders" USING btree ("updated_at");
  CREATE INDEX "folders_created_at_idx" ON "folders" USING btree ("created_at");
  CREATE INDEX "folders_rels_order_idx" ON "folders_rels" USING btree ("order");
  CREATE INDEX "folders_rels_parent_idx" ON "folders_rels" USING btree ("parent_id");
  CREATE INDEX "folders_rels_path_idx" ON "folders_rels" USING btree ("path");
  CREATE INDEX "folders_rels_admins_id_idx" ON "folders_rels" USING btree ("admins_id");
  CREATE INDEX "folders_rels_users_id_idx" ON "folders_rels" USING btree ("users_id");
  CREATE INDEX "_folders_v_parent_idx" ON "_folders_v" USING btree ("parent_id");
  CREATE INDEX "_folders_v_version_version__h_folders_idx" ON "_folders_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_folders_v_version_version_updated_at_idx" ON "_folders_v" USING btree ("version_updated_at");
  CREATE INDEX "_folders_v_version_version_created_at_idx" ON "_folders_v" USING btree ("version_created_at");
  CREATE INDEX "_folders_v_created_at_idx" ON "_folders_v" USING btree ("created_at");
  CREATE INDEX "_folders_v_updated_at_idx" ON "_folders_v" USING btree ("updated_at");
  CREATE INDEX "_folders_v_rels_order_idx" ON "_folders_v_rels" USING btree ("order");
  CREATE INDEX "_folders_v_rels_parent_idx" ON "_folders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_folders_v_rels_path_idx" ON "_folders_v_rels" USING btree ("path");
  CREATE INDEX "_folders_v_rels_admins_id_idx" ON "_folders_v_rels" USING btree ("admins_id");
  CREATE INDEX "_folders_v_rels_users_id_idx" ON "_folders_v_rels" USING btree ("users_id");
  CREATE INDEX "tags__h_tags_idx" ON "tags" USING btree ("_h_tags_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "tags_rels_order_idx" ON "tags_rels" USING btree ("order");
  CREATE INDEX "tags_rels_parent_idx" ON "tags_rels" USING btree ("parent_id");
  CREATE INDEX "tags_rels_path_idx" ON "tags_rels" USING btree ("path");
  CREATE INDEX "tags_rels_admins_id_idx" ON "tags_rels" USING btree ("admins_id");
  CREATE INDEX "tags_rels_users_id_idx" ON "tags_rels" USING btree ("users_id");
  CREATE INDEX "_tags_v_parent_idx" ON "_tags_v" USING btree ("parent_id");
  CREATE INDEX "_tags_v_version_version__h_tags_idx" ON "_tags_v" USING btree ("version__h_tags_id");
  CREATE INDEX "_tags_v_version_version_updated_at_idx" ON "_tags_v" USING btree ("version_updated_at");
  CREATE INDEX "_tags_v_version_version_created_at_idx" ON "_tags_v" USING btree ("version_created_at");
  CREATE INDEX "_tags_v_created_at_idx" ON "_tags_v" USING btree ("created_at");
  CREATE INDEX "_tags_v_updated_at_idx" ON "_tags_v" USING btree ("updated_at");
  CREATE INDEX "_tags_v_rels_order_idx" ON "_tags_v_rels" USING btree ("order");
  CREATE INDEX "_tags_v_rels_parent_idx" ON "_tags_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tags_v_rels_path_idx" ON "_tags_v_rels" USING btree ("path");
  CREATE INDEX "_tags_v_rels_admins_id_idx" ON "_tags_v_rels" USING btree ("admins_id");
  CREATE INDEX "_tags_v_rels_users_id_idx" ON "_tags_v_rels" USING btree ("users_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "users_rels_order_idx" ON "users_rels" USING btree ("order");
  CREATE INDEX "users_rels_parent_idx" ON "users_rels" USING btree ("parent_id");
  CREATE INDEX "users_rels_path_idx" ON "users_rels" USING btree ("path");
  CREATE INDEX "users_rels_admins_id_idx" ON "users_rels" USING btree ("admins_id");
  CREATE INDEX "users_rels_users_id_idx" ON "users_rels" USING btree ("users_id");
  CREATE INDEX "_users_v_version_sessions_order_idx" ON "_users_v_version_sessions" USING btree ("_order");
  CREATE INDEX "_users_v_version_sessions_parent_id_idx" ON "_users_v_version_sessions" USING btree ("_parent_id");
  CREATE INDEX "_users_v_parent_idx" ON "_users_v" USING btree ("parent_id");
  CREATE INDEX "_users_v_version_version_updated_at_idx" ON "_users_v" USING btree ("version_updated_at");
  CREATE INDEX "_users_v_version_version_created_at_idx" ON "_users_v" USING btree ("version_created_at");
  CREATE INDEX "_users_v_version_version_email_idx" ON "_users_v" USING btree ("version_email");
  CREATE INDEX "_users_v_created_at_idx" ON "_users_v" USING btree ("created_at");
  CREATE INDEX "_users_v_updated_at_idx" ON "_users_v" USING btree ("updated_at");
  CREATE INDEX "_users_v_rels_order_idx" ON "_users_v_rels" USING btree ("order");
  CREATE INDEX "_users_v_rels_parent_idx" ON "_users_v_rels" USING btree ("parent_id");
  CREATE INDEX "_users_v_rels_path_idx" ON "_users_v_rels" USING btree ("path");
  CREATE INDEX "_users_v_rels_admins_id_idx" ON "_users_v_rels" USING btree ("admins_id");
  CREATE INDEX "_users_v_rels_users_id_idx" ON "_users_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "workstations_code_idx" ON "workstations" USING btree ("code");
  CREATE INDEX "workstations_status_idx" ON "workstations" USING btree ("status");
  CREATE INDEX "workstations_updated_at_idx" ON "workstations" USING btree ("updated_at");
  CREATE INDEX "workstations_created_at_idx" ON "workstations" USING btree ("created_at");
  CREATE INDEX "workstations_rels_order_idx" ON "workstations_rels" USING btree ("order");
  CREATE INDEX "workstations_rels_parent_idx" ON "workstations_rels" USING btree ("parent_id");
  CREATE INDEX "workstations_rels_path_idx" ON "workstations_rels" USING btree ("path");
  CREATE INDEX "workstations_rels_admins_id_idx" ON "workstations_rels" USING btree ("admins_id");
  CREATE INDEX "workstations_rels_users_id_idx" ON "workstations_rels" USING btree ("users_id");
  CREATE INDEX "_workstations_v_parent_idx" ON "_workstations_v" USING btree ("parent_id");
  CREATE INDEX "_workstations_v_version_version_code_idx" ON "_workstations_v" USING btree ("version_code");
  CREATE INDEX "_workstations_v_version_version_status_idx" ON "_workstations_v" USING btree ("version_status");
  CREATE INDEX "_workstations_v_version_version_updated_at_idx" ON "_workstations_v" USING btree ("version_updated_at");
  CREATE INDEX "_workstations_v_version_version_created_at_idx" ON "_workstations_v" USING btree ("version_created_at");
  CREATE INDEX "_workstations_v_created_at_idx" ON "_workstations_v" USING btree ("created_at");
  CREATE INDEX "_workstations_v_updated_at_idx" ON "_workstations_v" USING btree ("updated_at");
  CREATE INDEX "_workstations_v_rels_order_idx" ON "_workstations_v_rels" USING btree ("order");
  CREATE INDEX "_workstations_v_rels_parent_idx" ON "_workstations_v_rels" USING btree ("parent_id");
  CREATE INDEX "_workstations_v_rels_path_idx" ON "_workstations_v_rels" USING btree ("path");
  CREATE INDEX "_workstations_v_rels_admins_id_idx" ON "_workstations_v_rels" USING btree ("admins_id");
  CREATE INDEX "_workstations_v_rels_users_id_idx" ON "_workstations_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_projects_owner_idx" ON "lab_projects" USING btree ("owner_id");
  CREATE INDEX "lab_projects_updated_at_idx" ON "lab_projects" USING btree ("updated_at");
  CREATE INDEX "lab_projects_created_at_idx" ON "lab_projects" USING btree ("created_at");
  CREATE INDEX "lab_projects_rels_order_idx" ON "lab_projects_rels" USING btree ("order");
  CREATE INDEX "lab_projects_rels_parent_idx" ON "lab_projects_rels" USING btree ("parent_id");
  CREATE INDEX "lab_projects_rels_path_idx" ON "lab_projects_rels" USING btree ("path");
  CREATE INDEX "lab_projects_rels_admins_id_idx" ON "lab_projects_rels" USING btree ("admins_id");
  CREATE INDEX "lab_projects_rels_users_id_idx" ON "lab_projects_rels" USING btree ("users_id");
  CREATE INDEX "_lab_projects_v_parent_idx" ON "_lab_projects_v" USING btree ("parent_id");
  CREATE INDEX "_lab_projects_v_version_version_owner_idx" ON "_lab_projects_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_projects_v_version_version_updated_at_idx" ON "_lab_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_projects_v_version_version_created_at_idx" ON "_lab_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_projects_v_created_at_idx" ON "_lab_projects_v" USING btree ("created_at");
  CREATE INDEX "_lab_projects_v_updated_at_idx" ON "_lab_projects_v" USING btree ("updated_at");
  CREATE INDEX "_lab_projects_v_rels_order_idx" ON "_lab_projects_v_rels" USING btree ("order");
  CREATE INDEX "_lab_projects_v_rels_parent_idx" ON "_lab_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_projects_v_rels_path_idx" ON "_lab_projects_v_rels" USING btree ("path");
  CREATE INDEX "_lab_projects_v_rels_admins_id_idx" ON "_lab_projects_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_projects_v_rels_users_id_idx" ON "_lab_projects_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_bookings_owner_idx" ON "lab_bookings" USING btree ("owner_id");
  CREATE INDEX "lab_bookings_workstation_idx" ON "lab_bookings" USING btree ("workstation_id");
  CREATE INDEX "lab_bookings_project_idx" ON "lab_bookings" USING btree ("project_id");
  CREATE UNIQUE INDEX "lab_bookings_reference_idx" ON "lab_bookings" USING btree ("reference");
  CREATE UNIQUE INDEX "lab_bookings_slot_key_idx" ON "lab_bookings" USING btree ("slot_key");
  CREATE INDEX "lab_bookings_day_idx" ON "lab_bookings" USING btree ("day");
  CREATE INDEX "lab_bookings_status_idx" ON "lab_bookings" USING btree ("status");
  CREATE INDEX "lab_bookings_updated_at_idx" ON "lab_bookings" USING btree ("updated_at");
  CREATE INDEX "lab_bookings_created_at_idx" ON "lab_bookings" USING btree ("created_at");
  CREATE INDEX "lab_bookings_rels_order_idx" ON "lab_bookings_rels" USING btree ("order");
  CREATE INDEX "lab_bookings_rels_parent_idx" ON "lab_bookings_rels" USING btree ("parent_id");
  CREATE INDEX "lab_bookings_rels_path_idx" ON "lab_bookings_rels" USING btree ("path");
  CREATE INDEX "lab_bookings_rels_admins_id_idx" ON "lab_bookings_rels" USING btree ("admins_id");
  CREATE INDEX "lab_bookings_rels_users_id_idx" ON "lab_bookings_rels" USING btree ("users_id");
  CREATE INDEX "_lab_bookings_v_parent_idx" ON "_lab_bookings_v" USING btree ("parent_id");
  CREATE INDEX "_lab_bookings_v_version_version_owner_idx" ON "_lab_bookings_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_bookings_v_version_version_workstation_idx" ON "_lab_bookings_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_bookings_v_version_version_project_idx" ON "_lab_bookings_v" USING btree ("version_project_id");
  CREATE INDEX "_lab_bookings_v_version_version_reference_idx" ON "_lab_bookings_v" USING btree ("version_reference");
  CREATE INDEX "_lab_bookings_v_version_version_slot_key_idx" ON "_lab_bookings_v" USING btree ("version_slot_key");
  CREATE INDEX "_lab_bookings_v_version_version_day_idx" ON "_lab_bookings_v" USING btree ("version_day");
  CREATE INDEX "_lab_bookings_v_version_version_status_idx" ON "_lab_bookings_v" USING btree ("version_status");
  CREATE INDEX "_lab_bookings_v_version_version_updated_at_idx" ON "_lab_bookings_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_bookings_v_version_version_created_at_idx" ON "_lab_bookings_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_bookings_v_created_at_idx" ON "_lab_bookings_v" USING btree ("created_at");
  CREATE INDEX "_lab_bookings_v_updated_at_idx" ON "_lab_bookings_v" USING btree ("updated_at");
  CREATE INDEX "_lab_bookings_v_rels_order_idx" ON "_lab_bookings_v_rels" USING btree ("order");
  CREATE INDEX "_lab_bookings_v_rels_parent_idx" ON "_lab_bookings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_bookings_v_rels_path_idx" ON "_lab_bookings_v_rels" USING btree ("path");
  CREATE INDEX "_lab_bookings_v_rels_admins_id_idx" ON "_lab_bookings_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_bookings_v_rels_users_id_idx" ON "_lab_bookings_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_reports_owner_idx" ON "lab_reports" USING btree ("owner_id");
  CREATE INDEX "lab_reports_workstation_idx" ON "lab_reports" USING btree ("workstation_id");
  CREATE INDEX "lab_reports_updated_at_idx" ON "lab_reports" USING btree ("updated_at");
  CREATE INDEX "lab_reports_created_at_idx" ON "lab_reports" USING btree ("created_at");
  CREATE INDEX "lab_reports_rels_order_idx" ON "lab_reports_rels" USING btree ("order");
  CREATE INDEX "lab_reports_rels_parent_idx" ON "lab_reports_rels" USING btree ("parent_id");
  CREATE INDEX "lab_reports_rels_path_idx" ON "lab_reports_rels" USING btree ("path");
  CREATE INDEX "lab_reports_rels_admins_id_idx" ON "lab_reports_rels" USING btree ("admins_id");
  CREATE INDEX "lab_reports_rels_users_id_idx" ON "lab_reports_rels" USING btree ("users_id");
  CREATE INDEX "_lab_reports_v_parent_idx" ON "_lab_reports_v" USING btree ("parent_id");
  CREATE INDEX "_lab_reports_v_version_version_owner_idx" ON "_lab_reports_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_reports_v_version_version_workstation_idx" ON "_lab_reports_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_reports_v_version_version_updated_at_idx" ON "_lab_reports_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_reports_v_version_version_created_at_idx" ON "_lab_reports_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_reports_v_created_at_idx" ON "_lab_reports_v" USING btree ("created_at");
  CREATE INDEX "_lab_reports_v_updated_at_idx" ON "_lab_reports_v" USING btree ("updated_at");
  CREATE INDEX "_lab_reports_v_rels_order_idx" ON "_lab_reports_v_rels" USING btree ("order");
  CREATE INDEX "_lab_reports_v_rels_parent_idx" ON "_lab_reports_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_reports_v_rels_path_idx" ON "_lab_reports_v_rels" USING btree ("path");
  CREATE INDEX "_lab_reports_v_rels_admins_id_idx" ON "_lab_reports_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_reports_v_rels_users_id_idx" ON "_lab_reports_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_waiting_owner_idx" ON "lab_waiting" USING btree ("owner_id");
  CREATE INDEX "lab_waiting_workstation_idx" ON "lab_waiting" USING btree ("workstation_id");
  CREATE INDEX "lab_waiting_project_idx" ON "lab_waiting" USING btree ("project_id");
  CREATE INDEX "lab_waiting_day_idx" ON "lab_waiting" USING btree ("day");
  CREATE INDEX "lab_waiting_status_idx" ON "lab_waiting" USING btree ("status");
  CREATE UNIQUE INDEX "lab_waiting_queue_key_idx" ON "lab_waiting" USING btree ("queue_key");
  CREATE INDEX "lab_waiting_updated_at_idx" ON "lab_waiting" USING btree ("updated_at");
  CREATE INDEX "lab_waiting_created_at_idx" ON "lab_waiting" USING btree ("created_at");
  CREATE INDEX "lab_waiting_rels_order_idx" ON "lab_waiting_rels" USING btree ("order");
  CREATE INDEX "lab_waiting_rels_parent_idx" ON "lab_waiting_rels" USING btree ("parent_id");
  CREATE INDEX "lab_waiting_rels_path_idx" ON "lab_waiting_rels" USING btree ("path");
  CREATE INDEX "lab_waiting_rels_admins_id_idx" ON "lab_waiting_rels" USING btree ("admins_id");
  CREATE INDEX "lab_waiting_rels_users_id_idx" ON "lab_waiting_rels" USING btree ("users_id");
  CREATE INDEX "_lab_waiting_v_parent_idx" ON "_lab_waiting_v" USING btree ("parent_id");
  CREATE INDEX "_lab_waiting_v_version_version_owner_idx" ON "_lab_waiting_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_waiting_v_version_version_workstation_idx" ON "_lab_waiting_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_waiting_v_version_version_project_idx" ON "_lab_waiting_v" USING btree ("version_project_id");
  CREATE INDEX "_lab_waiting_v_version_version_day_idx" ON "_lab_waiting_v" USING btree ("version_day");
  CREATE INDEX "_lab_waiting_v_version_version_status_idx" ON "_lab_waiting_v" USING btree ("version_status");
  CREATE INDEX "_lab_waiting_v_version_version_queue_key_idx" ON "_lab_waiting_v" USING btree ("version_queue_key");
  CREATE INDEX "_lab_waiting_v_version_version_updated_at_idx" ON "_lab_waiting_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_waiting_v_version_version_created_at_idx" ON "_lab_waiting_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_waiting_v_created_at_idx" ON "_lab_waiting_v" USING btree ("created_at");
  CREATE INDEX "_lab_waiting_v_updated_at_idx" ON "_lab_waiting_v" USING btree ("updated_at");
  CREATE INDEX "_lab_waiting_v_rels_order_idx" ON "_lab_waiting_v_rels" USING btree ("order");
  CREATE INDEX "_lab_waiting_v_rels_parent_idx" ON "_lab_waiting_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_waiting_v_rels_path_idx" ON "_lab_waiting_v_rels" USING btree ("path");
  CREATE INDEX "_lab_waiting_v_rels_admins_id_idx" ON "_lab_waiting_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_waiting_v_rels_users_id_idx" ON "_lab_waiting_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "lab_sessions_booking_idx" ON "lab_sessions" USING btree ("booking_id");
  CREATE INDEX "lab_sessions_owner_idx" ON "lab_sessions" USING btree ("owner_id");
  CREATE INDEX "lab_sessions_workstation_idx" ON "lab_sessions" USING btree ("workstation_id");
  CREATE UNIQUE INDEX "lab_sessions_reference_idx" ON "lab_sessions" USING btree ("reference");
  CREATE INDEX "lab_sessions_check_in_at_idx" ON "lab_sessions" USING btree ("check_in_at");
  CREATE INDEX "lab_sessions_check_out_at_idx" ON "lab_sessions" USING btree ("check_out_at");
  CREATE INDEX "lab_sessions_status_idx" ON "lab_sessions" USING btree ("status");
  CREATE INDEX "lab_sessions_updated_at_idx" ON "lab_sessions" USING btree ("updated_at");
  CREATE INDEX "lab_sessions_created_at_idx" ON "lab_sessions" USING btree ("created_at");
  CREATE INDEX "lab_sessions_rels_order_idx" ON "lab_sessions_rels" USING btree ("order");
  CREATE INDEX "lab_sessions_rels_parent_idx" ON "lab_sessions_rels" USING btree ("parent_id");
  CREATE INDEX "lab_sessions_rels_path_idx" ON "lab_sessions_rels" USING btree ("path");
  CREATE INDEX "lab_sessions_rels_admins_id_idx" ON "lab_sessions_rels" USING btree ("admins_id");
  CREATE INDEX "lab_sessions_rels_users_id_idx" ON "lab_sessions_rels" USING btree ("users_id");
  CREATE INDEX "_lab_sessions_v_parent_idx" ON "_lab_sessions_v" USING btree ("parent_id");
  CREATE INDEX "_lab_sessions_v_version_version_booking_idx" ON "_lab_sessions_v" USING btree ("version_booking_id");
  CREATE INDEX "_lab_sessions_v_version_version_owner_idx" ON "_lab_sessions_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_sessions_v_version_version_workstation_idx" ON "_lab_sessions_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_sessions_v_version_version_reference_idx" ON "_lab_sessions_v" USING btree ("version_reference");
  CREATE INDEX "_lab_sessions_v_version_version_check_in_at_idx" ON "_lab_sessions_v" USING btree ("version_check_in_at");
  CREATE INDEX "_lab_sessions_v_version_version_check_out_at_idx" ON "_lab_sessions_v" USING btree ("version_check_out_at");
  CREATE INDEX "_lab_sessions_v_version_version_status_idx" ON "_lab_sessions_v" USING btree ("version_status");
  CREATE INDEX "_lab_sessions_v_version_version_updated_at_idx" ON "_lab_sessions_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_sessions_v_version_version_created_at_idx" ON "_lab_sessions_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_sessions_v_created_at_idx" ON "_lab_sessions_v" USING btree ("created_at");
  CREATE INDEX "_lab_sessions_v_updated_at_idx" ON "_lab_sessions_v" USING btree ("updated_at");
  CREATE INDEX "_lab_sessions_v_rels_order_idx" ON "_lab_sessions_v_rels" USING btree ("order");
  CREATE INDEX "_lab_sessions_v_rels_parent_idx" ON "_lab_sessions_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_sessions_v_rels_path_idx" ON "_lab_sessions_v_rels" USING btree ("path");
  CREATE INDEX "_lab_sessions_v_rels_admins_id_idx" ON "_lab_sessions_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_sessions_v_rels_users_id_idx" ON "_lab_sessions_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_maintenance_workstation_idx" ON "lab_maintenance" USING btree ("workstation_id");
  CREATE INDEX "lab_maintenance_status_idx" ON "lab_maintenance" USING btree ("status");
  CREATE INDEX "lab_maintenance_updated_at_idx" ON "lab_maintenance" USING btree ("updated_at");
  CREATE INDEX "lab_maintenance_created_at_idx" ON "lab_maintenance" USING btree ("created_at");
  CREATE INDEX "lab_maintenance_rels_order_idx" ON "lab_maintenance_rels" USING btree ("order");
  CREATE INDEX "lab_maintenance_rels_parent_idx" ON "lab_maintenance_rels" USING btree ("parent_id");
  CREATE INDEX "lab_maintenance_rels_path_idx" ON "lab_maintenance_rels" USING btree ("path");
  CREATE INDEX "lab_maintenance_rels_admins_id_idx" ON "lab_maintenance_rels" USING btree ("admins_id");
  CREATE INDEX "lab_maintenance_rels_users_id_idx" ON "lab_maintenance_rels" USING btree ("users_id");
  CREATE INDEX "_lab_maintenance_v_parent_idx" ON "_lab_maintenance_v" USING btree ("parent_id");
  CREATE INDEX "_lab_maintenance_v_version_version_workstation_idx" ON "_lab_maintenance_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_maintenance_v_version_version_status_idx" ON "_lab_maintenance_v" USING btree ("version_status");
  CREATE INDEX "_lab_maintenance_v_version_version_updated_at_idx" ON "_lab_maintenance_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_maintenance_v_version_version_created_at_idx" ON "_lab_maintenance_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_maintenance_v_created_at_idx" ON "_lab_maintenance_v" USING btree ("created_at");
  CREATE INDEX "_lab_maintenance_v_updated_at_idx" ON "_lab_maintenance_v" USING btree ("updated_at");
  CREATE INDEX "_lab_maintenance_v_rels_order_idx" ON "_lab_maintenance_v_rels" USING btree ("order");
  CREATE INDEX "_lab_maintenance_v_rels_parent_idx" ON "_lab_maintenance_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_maintenance_v_rels_path_idx" ON "_lab_maintenance_v_rels" USING btree ("path");
  CREATE INDEX "_lab_maintenance_v_rels_admins_id_idx" ON "_lab_maintenance_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_maintenance_v_rels_users_id_idx" ON "_lab_maintenance_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_notifications_recipient_idx" ON "lab_notifications" USING btree ("recipient_id");
  CREATE INDEX "lab_notifications_updated_at_idx" ON "lab_notifications" USING btree ("updated_at");
  CREATE INDEX "lab_notifications_created_at_idx" ON "lab_notifications" USING btree ("created_at");
  CREATE INDEX "lab_notifications_rels_order_idx" ON "lab_notifications_rels" USING btree ("order");
  CREATE INDEX "lab_notifications_rels_parent_idx" ON "lab_notifications_rels" USING btree ("parent_id");
  CREATE INDEX "lab_notifications_rels_path_idx" ON "lab_notifications_rels" USING btree ("path");
  CREATE INDEX "lab_notifications_rels_admins_id_idx" ON "lab_notifications_rels" USING btree ("admins_id");
  CREATE INDEX "lab_notifications_rels_users_id_idx" ON "lab_notifications_rels" USING btree ("users_id");
  CREATE INDEX "_lab_notifications_v_parent_idx" ON "_lab_notifications_v" USING btree ("parent_id");
  CREATE INDEX "_lab_notifications_v_version_version_recipient_idx" ON "_lab_notifications_v" USING btree ("version_recipient_id");
  CREATE INDEX "_lab_notifications_v_version_version_updated_at_idx" ON "_lab_notifications_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_notifications_v_version_version_created_at_idx" ON "_lab_notifications_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_notifications_v_created_at_idx" ON "_lab_notifications_v" USING btree ("created_at");
  CREATE INDEX "_lab_notifications_v_updated_at_idx" ON "_lab_notifications_v" USING btree ("updated_at");
  CREATE INDEX "_lab_notifications_v_rels_order_idx" ON "_lab_notifications_v_rels" USING btree ("order");
  CREATE INDEX "_lab_notifications_v_rels_parent_idx" ON "_lab_notifications_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_notifications_v_rels_path_idx" ON "_lab_notifications_v_rels" USING btree ("path");
  CREATE INDEX "_lab_notifications_v_rels_admins_id_idx" ON "_lab_notifications_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_notifications_v_rels_users_id_idx" ON "_lab_notifications_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_appropriate_use_booking_idx" ON "lab_appropriate_use" USING btree ("booking_id");
  CREATE INDEX "lab_appropriate_use_owner_idx" ON "lab_appropriate_use" USING btree ("owner_id");
  CREATE INDEX "lab_appropriate_use_workstation_idx" ON "lab_appropriate_use" USING btree ("workstation_id");
  CREATE INDEX "lab_appropriate_use_updated_at_idx" ON "lab_appropriate_use" USING btree ("updated_at");
  CREATE INDEX "lab_appropriate_use_created_at_idx" ON "lab_appropriate_use" USING btree ("created_at");
  CREATE INDEX "lab_appropriate_use_rels_order_idx" ON "lab_appropriate_use_rels" USING btree ("order");
  CREATE INDEX "lab_appropriate_use_rels_parent_idx" ON "lab_appropriate_use_rels" USING btree ("parent_id");
  CREATE INDEX "lab_appropriate_use_rels_path_idx" ON "lab_appropriate_use_rels" USING btree ("path");
  CREATE INDEX "lab_appropriate_use_rels_admins_id_idx" ON "lab_appropriate_use_rels" USING btree ("admins_id");
  CREATE INDEX "lab_appropriate_use_rels_users_id_idx" ON "lab_appropriate_use_rels" USING btree ("users_id");
  CREATE INDEX "_lab_appropriate_use_v_parent_idx" ON "_lab_appropriate_use_v" USING btree ("parent_id");
  CREATE INDEX "_lab_appropriate_use_v_version_version_booking_idx" ON "_lab_appropriate_use_v" USING btree ("version_booking_id");
  CREATE INDEX "_lab_appropriate_use_v_version_version_owner_idx" ON "_lab_appropriate_use_v" USING btree ("version_owner_id");
  CREATE INDEX "_lab_appropriate_use_v_version_version_workstation_idx" ON "_lab_appropriate_use_v" USING btree ("version_workstation_id");
  CREATE INDEX "_lab_appropriate_use_v_version_version_updated_at_idx" ON "_lab_appropriate_use_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_appropriate_use_v_version_version_created_at_idx" ON "_lab_appropriate_use_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_appropriate_use_v_created_at_idx" ON "_lab_appropriate_use_v" USING btree ("created_at");
  CREATE INDEX "_lab_appropriate_use_v_updated_at_idx" ON "_lab_appropriate_use_v" USING btree ("updated_at");
  CREATE INDEX "_lab_appropriate_use_v_rels_order_idx" ON "_lab_appropriate_use_v_rels" USING btree ("order");
  CREATE INDEX "_lab_appropriate_use_v_rels_parent_idx" ON "_lab_appropriate_use_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_appropriate_use_v_rels_path_idx" ON "_lab_appropriate_use_v_rels" USING btree ("path");
  CREATE INDEX "_lab_appropriate_use_v_rels_admins_id_idx" ON "_lab_appropriate_use_v_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_appropriate_use_v_rels_users_id_idx" ON "_lab_appropriate_use_v_rels" USING btree ("users_id");
  CREATE INDEX "lab_audit_updated_at_idx" ON "lab_audit" USING btree ("updated_at");
  CREATE INDEX "lab_audit_created_at_idx" ON "lab_audit" USING btree ("created_at");
  CREATE INDEX "lab_audit_rels_order_idx" ON "lab_audit_rels" USING btree ("order");
  CREATE INDEX "lab_audit_rels_parent_idx" ON "lab_audit_rels" USING btree ("parent_id");
  CREATE INDEX "lab_audit_rels_path_idx" ON "lab_audit_rels" USING btree ("path");
  CREATE INDEX "lab_audit_rels_users_id_idx" ON "lab_audit_rels" USING btree ("users_id");
  CREATE INDEX "lab_audit_rels_admins_id_idx" ON "lab_audit_rels" USING btree ("admins_id");
  CREATE INDEX "_lab_audit_v_parent_idx" ON "_lab_audit_v" USING btree ("parent_id");
  CREATE INDEX "_lab_audit_v_version_version_updated_at_idx" ON "_lab_audit_v" USING btree ("version_updated_at");
  CREATE INDEX "_lab_audit_v_version_version_created_at_idx" ON "_lab_audit_v" USING btree ("version_created_at");
  CREATE INDEX "_lab_audit_v_created_at_idx" ON "_lab_audit_v" USING btree ("created_at");
  CREATE INDEX "_lab_audit_v_updated_at_idx" ON "_lab_audit_v" USING btree ("updated_at");
  CREATE INDEX "_lab_audit_v_rels_order_idx" ON "_lab_audit_v_rels" USING btree ("order");
  CREATE INDEX "_lab_audit_v_rels_parent_idx" ON "_lab_audit_v_rels" USING btree ("parent_id");
  CREATE INDEX "_lab_audit_v_rels_path_idx" ON "_lab_audit_v_rels" USING btree ("path");
  CREATE INDEX "_lab_audit_v_rels_users_id_idx" ON "_lab_audit_v_rels" USING btree ("users_id");
  CREATE INDEX "_lab_audit_v_rels_admins_id_idx" ON "_lab_audit_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_admins_id_idx" ON "payload_locked_documents_rels" USING btree ("admins_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("folders_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_workstations_id_idx" ON "payload_locked_documents_rels" USING btree ("workstations_id");
  CREATE INDEX "payload_locked_documents_rels_lab_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_projects_id");
  CREATE INDEX "payload_locked_documents_rels_lab_bookings_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_bookings_id");
  CREATE INDEX "payload_locked_documents_rels_lab_reports_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_reports_id");
  CREATE INDEX "payload_locked_documents_rels_lab_waiting_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_waiting_id");
  CREATE INDEX "payload_locked_documents_rels_lab_sessions_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_sessions_id");
  CREATE INDEX "payload_locked_documents_rels_lab_maintenance_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_maintenance_id");
  CREATE INDEX "payload_locked_documents_rels_lab_notifications_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_notifications_id");
  CREATE INDEX "payload_locked_documents_rels_lab_appropriate_use_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_appropriate_use_id");
  CREATE INDEX "payload_locked_documents_rels_lab_audit_id_idx" ON "payload_locked_documents_rels" USING btree ("lab_audit_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_admins_id_idx" ON "payload_preferences_rels" USING btree ("admins_id");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_admins_id_idx" ON "payload_llm_instructions_rels" USING btree ("admins_id");
  CREATE INDEX "payload_llm_instructions_rels_users_id_idx" ON "payload_llm_instructions_rels" USING btree ("users_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "admins_sessions" CASCADE;
  DROP TABLE "admins" CASCADE;
  DROP TABLE "admins_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_rels" CASCADE;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "_media_v_rels" CASCADE;
  DROP TABLE "folders" CASCADE;
  DROP TABLE "folders_rels" CASCADE;
  DROP TABLE "_folders_v" CASCADE;
  DROP TABLE "_folders_v_rels" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_rels" CASCADE;
  DROP TABLE "_tags_v" CASCADE;
  DROP TABLE "_tags_v_rels" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "users_rels" CASCADE;
  DROP TABLE "_users_v_version_sessions" CASCADE;
  DROP TABLE "_users_v" CASCADE;
  DROP TABLE "_users_v_rels" CASCADE;
  DROP TABLE "workstations" CASCADE;
  DROP TABLE "workstations_rels" CASCADE;
  DROP TABLE "_workstations_v" CASCADE;
  DROP TABLE "_workstations_v_rels" CASCADE;
  DROP TABLE "lab_projects" CASCADE;
  DROP TABLE "lab_projects_rels" CASCADE;
  DROP TABLE "_lab_projects_v" CASCADE;
  DROP TABLE "_lab_projects_v_rels" CASCADE;
  DROP TABLE "lab_bookings" CASCADE;
  DROP TABLE "lab_bookings_rels" CASCADE;
  DROP TABLE "_lab_bookings_v" CASCADE;
  DROP TABLE "_lab_bookings_v_rels" CASCADE;
  DROP TABLE "lab_reports" CASCADE;
  DROP TABLE "lab_reports_rels" CASCADE;
  DROP TABLE "_lab_reports_v" CASCADE;
  DROP TABLE "_lab_reports_v_rels" CASCADE;
  DROP TABLE "lab_waiting" CASCADE;
  DROP TABLE "lab_waiting_rels" CASCADE;
  DROP TABLE "_lab_waiting_v" CASCADE;
  DROP TABLE "_lab_waiting_v_rels" CASCADE;
  DROP TABLE "lab_sessions" CASCADE;
  DROP TABLE "lab_sessions_rels" CASCADE;
  DROP TABLE "_lab_sessions_v" CASCADE;
  DROP TABLE "_lab_sessions_v_rels" CASCADE;
  DROP TABLE "lab_maintenance" CASCADE;
  DROP TABLE "lab_maintenance_rels" CASCADE;
  DROP TABLE "_lab_maintenance_v" CASCADE;
  DROP TABLE "_lab_maintenance_v_rels" CASCADE;
  DROP TABLE "lab_notifications" CASCADE;
  DROP TABLE "lab_notifications_rels" CASCADE;
  DROP TABLE "_lab_notifications_v" CASCADE;
  DROP TABLE "_lab_notifications_v_rels" CASCADE;
  DROP TABLE "lab_appropriate_use" CASCADE;
  DROP TABLE "lab_appropriate_use_rels" CASCADE;
  DROP TABLE "_lab_appropriate_use_v" CASCADE;
  DROP TABLE "_lab_appropriate_use_v_rels" CASCADE;
  DROP TABLE "lab_audit" CASCADE;
  DROP TABLE "lab_audit_rels" CASCADE;
  DROP TABLE "_lab_audit_v" CASCADE;
  DROP TABLE "_lab_audit_v_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "payload_llm_instructions" CASCADE;
  DROP TABLE "payload_llm_instructions_rels" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum__users_v_version_role";
  DROP TYPE "public"."enum_workstations_status";
  DROP TYPE "public"."enum__workstations_v_version_status";
  DROP TYPE "public"."enum_lab_projects_category";
  DROP TYPE "public"."enum__lab_projects_v_version_category";
  DROP TYPE "public"."enum_lab_bookings_type";
  DROP TYPE "public"."enum_lab_bookings_status";
  DROP TYPE "public"."enum__lab_bookings_v_version_type";
  DROP TYPE "public"."enum__lab_bookings_v_version_status";
  DROP TYPE "public"."enum_lab_reports_category";
  DROP TYPE "public"."enum_lab_reports_priority";
  DROP TYPE "public"."enum_lab_reports_status";
  DROP TYPE "public"."enum__lab_reports_v_version_category";
  DROP TYPE "public"."enum__lab_reports_v_version_priority";
  DROP TYPE "public"."enum__lab_reports_v_version_status";
  DROP TYPE "public"."enum_lab_waiting_status";
  DROP TYPE "public"."enum__lab_waiting_v_version_status";
  DROP TYPE "public"."enum_lab_sessions_status";
  DROP TYPE "public"."enum__lab_sessions_v_version_status";
  DROP TYPE "public"."enum_lab_maintenance_status";
  DROP TYPE "public"."enum__lab_maintenance_v_version_status";
  DROP TYPE "public"."enum_lab_notifications_type";
  DROP TYPE "public"."enum__lab_notifications_v_version_type";
  DROP TYPE "public"."enum_lab_appropriate_use_severity";
  DROP TYPE "public"."enum_lab_appropriate_use_status";
  DROP TYPE "public"."enum__lab_appropriate_use_v_version_severity";
  DROP TYPE "public"."enum__lab_appropriate_use_v_version_status";
  DROP TYPE "public"."enum_payload_llm_instructions_entity_type";`)
}
