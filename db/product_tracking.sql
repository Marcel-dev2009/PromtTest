-- Run this in your Supabase SQL editor to enable product tracking.

CREATE TABLE IF NOT EXISTS product_interactions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  TEXT NOT NULL,
  product_title TEXT,
  action      TEXT NOT NULL,  -- 'view' | 'download_click' | 'format_select' | 'purchase_click'
  format_selected TEXT,
  user_name   TEXT,
  user_email  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_interactions_product_id ON product_interactions (product_id);
CREATE INDEX IF NOT EXISTS idx_product_interactions_action     ON product_interactions (action);
CREATE INDEX IF NOT EXISTS idx_product_interactions_created_at ON product_interactions (created_at DESC);

CREATE TABLE IF NOT EXISTS product_leads (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id    TEXT NOT NULL,
  product_title TEXT NOT NULL,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  how_heard     TEXT,
  format_selected TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_leads_product_id  ON product_leads (product_id);
CREATE INDEX IF NOT EXISTS idx_product_leads_created_at  ON product_leads (created_at DESC);
