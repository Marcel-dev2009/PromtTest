-- Migration: seed intro animation settings into site_content

INSERT INTO site_content (key, content)
SELECT
  'intro.settings',
  jsonb_build_object(
    'enable_intro', true,
    'intro_duration', 8,
    'name', 'Owoh Rejoice',
    'tagline', 'I Breathe Solutions',
    'logo_text', 'R',
    'background_video_url', '',
    'background_image_url', '',
    'profile_image_url', 'https://res.cloudinary.com/dmkibpczg/image/upload/v1764706219/SAVE_20251128_062354_2_kymcqz.jpg',
    'profile_image_public_id', '',
    'background_image_public_id', '',
    'titles', jsonb_build_array( 
      'Tech Visionary',
      'Global Changemaker',
      'Youth Leader',
      'Digital Architect', 
      'Innovation Pioneer'
    ),
    'identity_facts', jsonb_build_array(
      jsonb_build_object('text', 'I Love Jesus', 'icon', 'heart', 'color', '#ef4444'),
      jsonb_build_object('text', 'I am a Crowned Royal Prince', 'icon', 'crown', 'color', '#eab308'),
      jsonb_build_object('text', 'I am a Son Of God', 'icon', 'star', 'color', '#3b82f6')
    ),
    'phases', jsonb_build_array(
      jsonb_build_object('text', 'Initializing Innovation...', 'icon', 'sparkles'),
      jsonb_build_object('text', 'Architecting Digital Empires...', 'icon', 'code'),
      jsonb_build_object('text', 'Connecting Global Networks...', 'icon', 'globe'),
      jsonb_build_object('text', 'Powering Transformation...', 'icon', 'zap'),
      jsonb_build_object('text', 'Forging Excellence...', 'icon', 'award'),
      jsonb_build_object('text', 'Welcome to the Future...', 'icon', 'rocket')
    ),
    'show_particles', true,
    'show_video_background', false
  )
WHERE NOT EXISTS (SELECT 1 FROM site_content WHERE key = 'intro.settings');
