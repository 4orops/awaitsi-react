-- =============================================================================
-- MIGRATION 004: Product-updates opt-in and assessment phone number
-- Project      : Awaitsi website (public lead tables)
-- Approved     : by the founder, 18 December 2026 (review the file before running)
-- Description  : Adds two columns. Existing rows are not changed, except the
--                backfill below for people who already opted in.
--                  quotes.product_updates   boolean, not null, default false
--                  assessment_leads.phone   text, may be empty
-- Run on       : Supabase SQL Editor (or supabase db push), AFTER exporting the
--                quotes and assessment_leads tables as a backup.
--
-- Order        : The website code works with or without this migration. Until it
--                is applied, submissions are saved without the new fields and the
--                function logs "[DB_FALLBACK] ... Apply migration 004."
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- quotes.product_updates: the early-access "send me product updates" opt-in.
-- No tick means no consent, so the default is false (POPIA s69 direct marketing).
-- -----------------------------------------------------------------------------
ALTER TABLE public.quotes
  ADD COLUMN IF NOT EXISTS product_updates BOOLEAN NOT NULL DEFAULT false;

COMMENT ON COLUMN public.quotes.product_updates IS
  'True only when the person ticked "send me product updates" (early-access form). Direct-marketing consent.';

-- -----------------------------------------------------------------------------
-- assessment_leads.phone: optional phone from the digital assessment form.
-- Same 20-character limit as quotes.phone; older leads have no phone.
-- -----------------------------------------------------------------------------
ALTER TABLE public.assessment_leads
  ADD COLUMN IF NOT EXISTS phone TEXT CHECK (phone IS NULL OR char_length(phone) <= 20);

-- -----------------------------------------------------------------------------
-- Backfill: early-access sign-ups whose text already records the opt-in.
-- The form writes the line "Product updates: yes" into quotes.description.
-- -----------------------------------------------------------------------------
UPDATE public.quotes
SET    product_updates = true
WHERE  project_type = 'Business Cloud early access'
  AND  description ILIKE '%Product updates: yes%';

COMMIT;

-- -----------------------------------------------------------------------------
-- Check afterwards (optional):
--   SELECT count(*) FILTER (WHERE product_updates) AS opted_in, count(*) AS total
--   FROM public.quotes WHERE project_type = 'Business Cloud early access';
-- -----------------------------------------------------------------------------
