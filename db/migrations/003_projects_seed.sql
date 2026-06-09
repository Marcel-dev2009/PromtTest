-- Seed a few example tags (adjust as needed)
INSERT INTO project_tags (name) VALUES
 ('Next.js'), ('TypeScript'), ('Tailwind CSS'), ('Supabase'), ('Cloudinary')
ON CONFLICT (name) DO NOTHING;
