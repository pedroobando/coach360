-- ==========================================
-- MIGRACIÓN: Marketplace Coach360
-- Agrega tablas para sistema de compras y verificación de pagos
-- ==========================================

-- Nuevos enums para marketplace
DO $$
BEGIN
    -- purchase_status enum
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'purchase_status') THEN
        CREATE TYPE "purchase_status" AS ENUM ('pending', 'verified', 'rejected');
    END IF;
    
    -- execution_status enum
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'execution_status') THEN
        CREATE TYPE "execution_status" AS ENUM ('not_started', 'in_progress', 'completed', 'abandoned');
    END IF;
    
    -- receipt_status enum
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'receipt_status') THEN
        CREATE TYPE "receipt_status" AS ENUM ('pending', 'verified', 'rejected');
    END IF;
    
    -- account_type enum
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'account_type') THEN
        CREATE TYPE "account_type" AS ENUM ('ahorros', 'corriente');
    END IF;
END $$;

-- ==========================================
-- 1. Modificar tabla plans (agregar soft delete)
-- ==========================================
ALTER TABLE "plans" 
ADD COLUMN IF NOT EXISTS "is_deleted" boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS "deleted_at" timestamp;

CREATE INDEX IF NOT EXISTS "plans_is_deleted_idx" ON "plans" ("is_deleted");

-- ==========================================
-- 2. Crear tabla countries
-- ==========================================
CREATE TABLE IF NOT EXISTS "countries" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "code" varchar(2) NOT NULL UNIQUE,
    "name" varchar(100) NOT NULL,
    "currency" varchar(3) NOT NULL,
    "currency_symbol" varchar(10),
    "phone_code" varchar(5),
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "countries_code_idx" ON "countries" ("code");
CREATE INDEX IF NOT EXISTS "countries_is_active_idx" ON "countries" ("is_active");

-- ==========================================
-- 3. Crear tabla banks
-- ==========================================
CREATE TABLE IF NOT EXISTS "banks" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "country_id" uuid NOT NULL REFERENCES "countries"("id") ON DELETE cascade,
    "name" varchar(100) NOT NULL,
    "code" varchar(20),
    "swift_code" varchar(20),
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "banks_country_id_idx" ON "banks" ("country_id");
CREATE INDEX IF NOT EXISTS "banks_name_idx" ON "banks" ("name");
CREATE INDEX IF NOT EXISTS "banks_is_active_idx" ON "banks" ("is_active");

-- ==========================================
-- 4. Crear tabla bank_accounts
-- ==========================================
CREATE TABLE IF NOT EXISTS "bank_accounts" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "bank_id" uuid NOT NULL REFERENCES "banks"("id") ON DELETE cascade,
    "account_number" varchar(50) NOT NULL,
    "account_type" "account_type" NOT NULL,
    "account_holder" varchar(255) NOT NULL,
    "holder_id" varchar(50) NOT NULL,
    "holder_id_type" varchar(20),
    "email" varchar(100),
    "phone" varchar(20),
    "instructions" text,
    "is_default" boolean DEFAULT false NOT NULL,
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "bank_accounts_bank_id_idx" ON "bank_accounts" ("bank_id");
CREATE INDEX IF NOT EXISTS "bank_accounts_is_active_idx" ON "bank_accounts" ("is_active");
CREATE INDEX IF NOT EXISTS "bank_accounts_is_default_idx" ON "bank_accounts" ("is_default");

-- ==========================================
-- 5. Crear tabla plan_purchases
-- Referencia a athletes (atletas compradores)
-- ==========================================
CREATE TABLE IF NOT EXISTS "plan_purchases" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "purchaser_id" uuid NOT NULL REFERENCES "athletes"("id") ON DELETE cascade,
    "plan_id" uuid NOT NULL REFERENCES "plans"("id") ON DELETE cascade,
    "price_paid" decimal(10, 2) NOT NULL,
    "currency" varchar(3) DEFAULT 'USD' NOT NULL,
    "status" "purchase_status" DEFAULT 'pending' NOT NULL,
    "payment_receipt_id" uuid,
    "purchased_at" timestamp DEFAULT now() NOT NULL,
    "verified_at" timestamp,
    "verified_by" uuid,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    UNIQUE("purchaser_id", "plan_id")
);

CREATE INDEX IF NOT EXISTS "plan_purchases_purchaser_id_idx" ON "plan_purchases" ("purchaser_id");
CREATE INDEX IF NOT EXISTS "plan_purchases_plan_id_idx" ON "plan_purchases" ("plan_id");
CREATE INDEX IF NOT EXISTS "plan_purchases_status_idx" ON "plan_purchases" ("status");
CREATE INDEX IF NOT EXISTS "plan_purchases_purchased_at_idx" ON "plan_purchases" ("purchased_at");

-- ==========================================
-- 6. Crear tabla plan_executions
-- ==========================================
CREATE TABLE IF NOT EXISTS "plan_executions" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "purchase_id" uuid NOT NULL REFERENCES "plan_purchases"("id") ON DELETE cascade,
    "status" "execution_status" DEFAULT 'not_started' NOT NULL,
    "start_date" date,
    "target_end_date" date,
    "completed_at" timestamp,
    "abandoned_at" timestamp,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "plan_executions_purchase_id_idx" ON "plan_executions" ("purchase_id");
CREATE INDEX IF NOT EXISTS "plan_executions_status_idx" ON "plan_executions" ("status");
CREATE INDEX IF NOT EXISTS "plan_executions_start_date_idx" ON "plan_executions" ("start_date");

-- ==========================================
-- 7. Crear tabla payment_receipts
-- Referencia a athletes (usuarios que pagan)
-- ==========================================
CREATE TABLE IF NOT EXISTS "payment_receipts" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "user_id" uuid NOT NULL REFERENCES "athletes"("id") ON DELETE cascade,
    "plan_id" uuid NOT NULL REFERENCES "plans"("id") ON DELETE cascade,
    "amount" decimal(10, 2) NOT NULL,
    "currency" varchar(3) DEFAULT 'USD' NOT NULL,
    "receipt_image_url" varchar(500) NOT NULL,
    "reference_number" varchar(100),
    "bank_name" varchar(100),
    "deposit_date" date,
    "notes" text,
    "status" "receipt_status" DEFAULT 'pending' NOT NULL,
    "reviewed_by" uuid,
    "review_notes" text,
    "reviewed_at" timestamp,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "payment_receipts_user_id_idx" ON "payment_receipts" ("user_id");
CREATE INDEX IF NOT EXISTS "payment_receipts_plan_id_idx" ON "payment_receipts" ("plan_id");
CREATE INDEX IF NOT EXISTS "payment_receipts_status_idx" ON "payment_receipts" ("status");
CREATE INDEX IF NOT EXISTS "payment_receipts_reference_number_idx" ON "payment_receipts" ("reference_number");
CREATE INDEX IF NOT EXISTS "payment_receipts_created_at_idx" ON "payment_receipts" ("created_at");

-- ==========================================
-- 8. Crear tabla reviews
-- Referencia a athletes (reviewers)
-- ==========================================
CREATE TABLE IF NOT EXISTS "reviews" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "plan_id" uuid NOT NULL REFERENCES "plans"("id") ON DELETE cascade,
    "reviewer_id" uuid NOT NULL REFERENCES "athletes"("id") ON DELETE cascade,
    "purchase_id" uuid NOT NULL REFERENCES "plan_purchases"("id") ON DELETE cascade,
    "rating" integer NOT NULL,
    "comment" text,
    "is_visible" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "reviews_plan_id_idx" ON "reviews" ("plan_id");
CREATE INDEX IF NOT EXISTS "reviews_reviewer_id_idx" ON "reviews" ("reviewer_id");
CREATE INDEX IF NOT EXISTS "reviews_purchase_id_idx" ON "reviews" ("purchase_id");
CREATE INDEX IF NOT EXISTS "reviews_rating_idx" ON "reviews" ("rating");
CREATE INDEX IF NOT EXISTS "reviews_created_at_idx" ON "reviews" ("created_at");

-- Agregar constraint CHECK para rating entre 1 y 5
ALTER TABLE "reviews" 
ADD CONSTRAINT "reviews_rating_check" 
CHECK ("rating" >= 1 AND "rating" <= 5);

-- ==========================================
-- INSERTAR DATOS INICIALES
-- ==========================================

-- País: Venezuela
INSERT INTO "countries" ("code", "name", "currency", "currency_symbol", "phone_code", "is_active")
VALUES ('VE', 'Venezuela', 'VES', 'Bs.', '+58', true)
ON CONFLICT ("code") DO NOTHING;

-- Bancos de Venezuela (ejemplos)
INSERT INTO "banks" ("country_id", "name", "code", "is_active")
SELECT 
    c."id", 
    b."name", 
    b."code",
    true
FROM "countries" c
CROSS JOIN (VALUES 
    ('Banesco', '0134'),
    ('Banco de Venezuela', '0102'),
    ('Mercantil', '0105'),
    ('BOD', '0116'),
    ('Provincial', '0108')
) AS b("name", "code")
WHERE c."code" = 'VE'
ON CONFLICT DO NOTHING;
