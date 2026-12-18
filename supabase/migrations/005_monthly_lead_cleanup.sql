-- =============================================================================
-- MIGRATION 005: Monthly deletion of old website enquiries
-- Project      : Awaitsi website (public lead tables)
-- Approved     : by the founder, 18 December 2026 (review the file before running)
-- Why          : The privacy policy says: "Each month we delete enquiries that are
--                more than 12 months old and did not lead to work, from both the
--                database and our inbox." This automates the database half.
--                The inbox half is still done by hand.
--
-- What it does :
--   1. Adds keep_record (boolean, default false) to messages, quotes and
--      assessment_leads. Tick it in the Table Editor for an enquiry that became
--      a client, and the job leaves that row alone.
--   2. Creates public.purge_old_leads(), which deletes rows older than 12 months
--      where keep_record is false, and returns how many it deleted per table.
--      Only the database owner can run it: the website's anon key cannot.
--   3. Schedules it with pg_cron on the 1st of every month at 02:00 UTC
--      (04:00 in South Africa). Re-running this file updates the same job.
--
-- Run on       : Supabase SQL Editor, AFTER exporting messages, quotes and
--                assessment_leads as a backup, and AFTER ticking keep_record on
--                any client rows older than 12 months (see the check queries at
--                the end). Deleted rows cannot be recovered except from backups.
--
-- Independent of migration 004: either can be run first.
-- =============================================================================

-- pg_cron must be created outside a transaction block on some setups.
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;

BEGIN;

-- -----------------------------------------------------------------------------
-- 1. keep_record: rows the founder wants kept (enquiries that became clients).
-- -----------------------------------------------------------------------------
ALTER TABLE public.messages         ADD COLUMN IF NOT EXISTS keep_record BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.quotes           ADD COLUMN IF NOT EXISTS keep_record BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.assessment_leads ADD COLUMN IF NOT EXISTS keep_record BOOLEAN NOT NULL DEFAULT false;

COMMENT ON COLUMN public.messages.keep_record         IS 'True = never auto-deleted (enquiry led to work). See migration 005.';
COMMENT ON COLUMN public.quotes.keep_record           IS 'True = never auto-deleted (enquiry led to work). See migration 005.';
COMMENT ON COLUMN public.assessment_leads.keep_record IS 'True = never auto-deleted (enquiry led to work). See migration 005.';

-- -----------------------------------------------------------------------------
-- 2. The cleanup function.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.purge_old_leads()
RETURNS TABLE (table_name TEXT, deleted BIGINT)
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  cutoff TIMESTAMPTZ := NOW() - INTERVAL '12 months';
  n BIGINT;
BEGIN
  DELETE FROM public.messages WHERE created_at < cutoff AND NOT keep_record;
  GET DIAGNOSTICS n = ROW_COUNT;
  table_name := 'messages'; deleted := n; RETURN NEXT;

  DELETE FROM public.quotes WHERE created_at < cutoff AND NOT keep_record;
  GET DIAGNOSTICS n = ROW_COUNT;
  table_name := 'quotes'; deleted := n; RETURN NEXT;

  DELETE FROM public.assessment_leads WHERE created_at < cutoff AND NOT keep_record;
  GET DIAGNOSTICS n = ROW_COUNT;
  table_name := 'assessment_leads'; deleted := n; RETURN NEXT;
END;
$$;

COMMENT ON FUNCTION public.purge_old_leads() IS
  'Deletes website enquiries older than 12 months unless keep_record is true. Run monthly by pg_cron (migration 005).';

-- Functions in public are callable by everyone by default, and Supabase exposes
-- them at /rest/v1/rpc. Lock this one down so the website's keys cannot call it.
REVOKE ALL ON FUNCTION public.purge_old_leads() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.purge_old_leads() FROM anon, authenticated;

-- -----------------------------------------------------------------------------
-- 3. The monthly schedule (cron times are UTC). Same name = same job on re-run.
-- -----------------------------------------------------------------------------
SELECT cron.schedule(
  'purge-old-website-leads',
  '0 2 1 * *',
  'SELECT * FROM public.purge_old_leads()'
);

COMMIT;

-- =============================================================================
-- CHECK QUERIES (run separately; they change nothing)
-- =============================================================================
-- Before running the migration: what the first run would delete.
--   SELECT 'messages' AS t, COUNT(*) FROM public.messages WHERE created_at < NOW() - INTERVAL '12 months'
--   UNION ALL SELECT 'quotes', COUNT(*) FROM public.quotes WHERE created_at < NOW() - INTERVAL '12 months'
--   UNION ALL SELECT 'assessment_leads', COUNT(*) FROM public.assessment_leads WHERE created_at < NOW() - INTERVAL '12 months';
--
-- The job is scheduled:
--   SELECT jobid, jobname, schedule, active FROM cron.job WHERE jobname = 'purge-old-website-leads';
--
-- Past runs (status and message; the row counts are in return_message's output):
--   SELECT start_time, status, return_message FROM cron.job_run_details
--   WHERE jobid = (SELECT jobid FROM cron.job WHERE jobname = 'purge-old-website-leads')
--   ORDER BY start_time DESC LIMIT 12;
--
-- To stop the job:
--   SELECT cron.unschedule('purge-old-website-leads');
-- =============================================================================
