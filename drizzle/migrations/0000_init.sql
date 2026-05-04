CREATE TABLE "chats" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" text NOT NULL,
	"role" text NOT NULL,
	"content" text NOT NULL,
	"thinking_text" text,
	"audio_base64" text,
	"image_url" text,
	"timestamp" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "plant_analysis_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" text NOT NULL,
	"image_url" text NOT NULL,
	"plant_name" text,
	"plant_description" text,
	"plant_probability" real,
	"disease" text NOT NULL,
	"probability" real NOT NULL,
	"symptoms" text,
	"treatment" text,
	"prevention" text,
	"is_healthy" text NOT NULL,
	"timestamp" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_settings" (
	"session_id" text PRIMARY KEY NOT NULL,
	"language" text DEFAULT 'en-IN' NOT NULL,
	"lat" text,
	"lon" text
);
