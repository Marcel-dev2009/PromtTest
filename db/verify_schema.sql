-- Introspection & verification script
-- Run: psql "$DATABASE_URL" -f db/verify_schema.sql

\echo '=== Table existence ==='
SELECT tablename FROM pg_tables WHERE schemaname='public' AND tablename IN ('recognitions','projects','project_tags','project_project_tags','project_gallery','speaking_engagements','speaking_media','site_settings');

\echo '=== Recognitions columns ==='
SELECT column_name, data_type FROM information_schema.columns WHERE table_name='recognitions' ORDER BY ordinal_position;

\echo '=== Projects columns ==='
SELECT column_name, data_type FROM information_schema.columns WHERE table_name='projects' ORDER BY ordinal_position;

\echo '=== Project gallery columns ==='
SELECT column_name, data_type FROM information_schema.columns WHERE table_name='project_gallery' ORDER BY ordinal_position;

\echo '=== Speaking columns ==='
SELECT column_name, data_type FROM information_schema.columns WHERE table_name='speaking_engagements' ORDER BY ordinal_position;

\echo '=== Site settings ==='
SELECT column_name, data_type FROM information_schema.columns WHERE table_name='site_settings' ORDER BY ordinal_position;

\echo '=== Sample featured counts ==='
SELECT 'recognitions' AS type, COUNT(*) FROM recognitions WHERE is_featured = true
UNION ALL
SELECT 'projects', COUNT(*) FROM projects WHERE featured = true
UNION ALL
SELECT 'speaking', COUNT(*) FROM speaking_engagements WHERE featured = true;

\echo '=== Sample project with tags and gallery ==='
WITH p AS (SELECT id, slug FROM projects LIMIT 1)
SELECT p.slug,
       (SELECT array_agg(pt.name) FROM project_project_tags ppt JOIN project_tags pt ON pt.id=ppt.tag_id WHERE ppt.project_id=p.id) AS tags,
       (SELECT json_agg(row_to_json(g)) FROM (SELECT image_url, image_public_id, position FROM project_gallery WHERE project_id=p.id ORDER BY position) g) AS gallery
FROM p;

\echo '=== Settings row ==='
SELECT site_title, tagline, background_music_url, music_volume, music_autoplay, music_loop FROM site_settings LIMIT 1;
