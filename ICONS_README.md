# PWA Icons Required

To complete the PWA setup, you need to add the following icon files to the `public` directory:

## Required Icons

1. **pwa-192x192.png** - 192x192 pixels
   - Used for Android home screen and app shortcuts
   - Should be a square icon with rounded corners (handled by the OS)

2. **pwa-512x512.png** - 512x512 pixels
   - Used for Android splash screens and high-resolution displays
   - Should be a square icon, maskable (can be cropped by the OS)

3. **apple-touch-icon.png** - 180x180 pixels (recommended)
   - Used for iOS home screen icon
   - Should NOT have rounded corners (iOS adds them automatically)

4. **favicon.ico** - 32x32 pixels (or multi-size)
   - Traditional favicon for browser tabs

## Icon Design Guidelines

- Use a simple, recognizable design
- Ensure important elements are in the center (safe zone)
- For maskable icons (512x512), keep important content within the center 80% (safe zone)
- Use high contrast colors for visibility
- Test on both light and dark backgrounds

## Generating Icons

You can use online tools like:
- [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Favicon.io](https://favicon.io/)

Or create them manually using design tools like:
- Figma
- Adobe Illustrator
- Canva

## Quick Start

1. Create a 512x512 master icon
2. Generate all sizes from the master
3. Place all files in the `public` directory
4. The app will automatically use them

## Testing

After adding icons:
1. Build the app: `npm run build`
2. Serve the build: `npm run preview`
3. Test install prompt and verify icons appear correctly
4. Check on both Android and iOS devices if possible

