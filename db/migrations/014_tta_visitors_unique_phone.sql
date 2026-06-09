-- 014_tta_visitors_unique_phone.sql
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE schemaname='public' AND tablename='tta_visitors' AND indexname='idx_tta_visitors_phone_unique'
  ) THEN
    CREATE UNIQUE INDEX idx_tta_visitors_phone_unique ON tta_visitors (phone);
  END IF;
END $$;
