-- =============================================================================
-- MIGRATION 001a: Create assessment_leads (repair)
-- Project      : Awaitsi website (public lead tables)
-- Why          : Migration 001 defines assessment_leads, but the table was never
--                created in the live project (found 19 December 2026). Without it:
--                  - Digital Assessment submissions fail to save, and
--                  - migrations 004 and 005 roll back, because both alter it.
--                Re-running all of 001 is not safe: its CREATE POLICY lines for
--                messages and quotes fail if those policies already exist.
-- What it does : Creates assessment_leads exactly as 001 defines it, with row-level
--                security: the website may insert, only signed-in users may read.
--                Safe to run more than once. Touches no other table.
-- Run on       : Supabase SQL Editor, BEFORE migrations 004 and 005.
-- =============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.assessment_leads (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200),
  email       TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  score       SMALLINT CHECK (score BETWEEN 0 AND 100),
  answers     JSONB,                    -- Raw assessment answers for analysis
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE public.assessment_leads IS
  'Lead capture from the Digital Readiness Assessment tool. Score and raw answers stored for analysis.';

ALTER TABLE public.assessment_leads ENABLE ROW LEVEL SECURITY;

-- The website's functions insert with the anon key. Supabase usually grants this
-- by default; granting it explicitly makes sure. RLS still limits it to INSERT.
GRANT INSERT ON public.assessment_leads TO anon, authenticated;

-- CREATE POLICY has no IF NOT EXISTS, so check first.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public'
                 AND tablename = 'assessment_leads' AND policyname = 'assessment_leads_public_insert') THEN
    CREATE POLICY "assessment_leads_public_insert" ON public.assessment_leads
      FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public'
                 AND tablename = 'assessment_leads' AND policyname = 'assessment_leads_authenticated_select') THEN
    CREATE POLICY "assessment_leads_authenticated_select" ON public.assessment_leads
      FOR SELECT USING (auth.role() = 'authenticated');
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS idx_assessment_leads_email ON public.assessment_leads (email);
CREATE INDEX IF NOT EXISTS idx_assessment_leads_score ON public.assessment_leads (score);

COMMIT;
