-- Migration: coming_soon_pages table for per-route Coming Soon toggle
-- Stores whether a route should render the Coming Soon page, plus optional per-route messaging.

CREATE TABLE IF NOT EXISTS coming_soon_pages (
  route TEXT PRIMARY KEY,
  enabled BOOLEAN NOT NULL DEFAULT false,
  title TEXT,
  description TEXT,
  estimated_date TEXT,
  show_notify_me BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS coming_soon_pages_set_updated_at ON coming_soon_pages;
CREATE TRIGGER coming_soon_pages_set_updated_at
BEFORE UPDATE ON coming_soon_pages
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Seed defaults (matches current hard-coded coming soon pages)
INSERT INTO coming_soon_pages (route, enabled, title, description, estimated_date, show_notify_me)
VALUES
  ('/my-vault', true, 'My Vault', 'Your personal resource hub is coming soon. Store, organize, and access your exclusive content all in one place.', 'Q1 2026', true),
  ('/my-vault/store', true, 'Vault Store', 'Discover premium resources and exclusive content. Our store is being stocked with amazing products just for you.', 'Q1 2026', true),
  ('/projects', true, 'Projects Showcase', 'Explore my portfolio of innovative projects and digital solutions. Exciting work coming soon to inspire and inform.', 'Q1 2026', true),
  ('/recognitions', true, 'Awards & Recognitions', 'Discover my achievements, certifications, and professional recognitions. This showcase is being refined for you.', 'Q1 2026', true),
  ('/speaking', true, 'Speaking Engagements', 'View my talks, workshops, and presentations on technology and leadership. My speaking archive is coming soon.', 'Q1 2026', true)
ON CONFLICT (route) DO NOTHING;
