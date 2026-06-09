-- Migration: site_content table for editable site text/sections from admin

CREATE TABLE IF NOT EXISTS site_content (
  key TEXT PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS site_content_set_updated_at ON site_content;
CREATE TRIGGER site_content_set_updated_at
BEFORE UPDATE ON site_content
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Seed hero content if missing
INSERT INTO site_content (key, content)
SELECT
  'home.hero', 
  jsonb_build_object(
    'headline', 'I am Owoh Rejoice! I Build What Nations Stand On',
    'subheadline', 'I don’t just solve problems — I architect platforms that shape industries, empower generations, and carry the weight of divine intention',
    'ctaText', 'Visit My Vault',
    'ctaLink', '/my-vault',
    'secondaryCtaText', 'Check Out My Projects',
    'secondaryCtaLink', '/projects',
    'profileImage', 'https://res.cloudinary.com/dmkibpczg/image/upload/v1764706219/SAVE_20251128_062354_2_kymcqz.jpg'
  )
WHERE NOT EXISTS (SELECT 1 FROM site_content WHERE key = 'home.hero');
