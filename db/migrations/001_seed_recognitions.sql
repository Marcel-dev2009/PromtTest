-- Seed: initial recognition data
-- Run after creating tables in schema.sql

INSERT INTO recognitions (
  slug, type, title, category, year, description, image_url, is_featured
) VALUES (
  'foya-under-30-award',
  'award',
  'Mediapreneur of the Year - Under 30',
  'Technology & Innovation',
  '2024',
  'Recognized as a Final Phase Nominee for outstanding contributions in media entrepreneurship and digital innovation. Honored among emerging leaders shaping the future of technology and media.',
  'https://res.cloudinary.com/dmkibpczg/image/upload/v1762405797/owohrejoice_gmail.comNomineeCert_1_ri9t8p.png',
  true
) ON CONFLICT (slug) DO NOTHING;
