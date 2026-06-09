# Brand Guidelines

## Canonical assets

- Wordmark (white): `/public/brand/logo-white.png`
- Wordmark (black): `/public/brand/logo-black.png`
- Wordmark (gradient): `/public/brand/logo-gradient.png`
- Square avatar: `/public/brand/avatar-square.png`
- Favicon icon: `/app/icon.png` and `/public/icon.png`
- Apple touch icon: `/app/apple-icon.png` and `/public/apple-icon.png`

## Variant usage

- Use the `white` logo on dark backgrounds.
- Use the `black` logo on bright/light backgrounds where maximum contrast is needed.
- Use the `gradient` logo on light surfaces for primary brand emphasis.

## Component usage

- Always use `components/ui/brand-logo.tsx` for wordmark rendering.
- Avoid combining the wordmark image with adjacent duplicate text such as "Owoh Rejoice".
- Keep logo links pointed to `/` in top-level navigation and admin headers.

## Icon policy

- Use the square avatar asset for small square contexts (favicon, touch icons, compact badges).
- Do not use the horizontal wordmark directly as favicon because it loses legibility at small sizes.