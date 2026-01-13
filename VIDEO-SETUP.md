# Hero Video Setup Guide

## 📹 Adding Your Background Video

The hero section now supports a beautiful background video with a dark overlay. Follow these steps to add your video:

### 1. Prepare Your Video File

**Recommended Specifications:**
- **Resolution**: 1920x1080 (Full HD) or higher
- **Format**: MP4 (H.264) and WebM for best browser compatibility
- **Duration**: 10-30 seconds (will loop automatically)
- **File Size**: Under 5MB for optimal loading
- **Content**: Chocolate making, Fijian scenery, or abstract food visuals

**Free Video Resources:**
- Pexels: https://www.pexels.com/videos/
- Pixabay: https://pixabay.com/videos/
- Coverr: https://coverr.co/

Search terms: "chocolate", "tropical", "fiji", "food preparation", "cooking"

### 2. Optimize Your Video

Use a video compressor to reduce file size:
- **Online**: https://www.freeconvert.com/video-compressor
- **Desktop**: HandBrake (free, open-source)

**Compression Settings:**
- Codec: H.264
- Quality: Medium (60-70%)
- Audio: Remove (not needed for background video)

### 3. Create Both Formats

Convert your video to both MP4 and WebM for maximum browser support:
- **MP4**: For Safari, Chrome, Edge
- **WebM**: For Firefox, Opera

**Conversion Tool**: https://cloudconvert.com/mp4-to-webm

### 4. Add Files to Your Project

1. Create the `assets` folder if it doesn't exist:
   ```bash
   mkdir -p assets
   ```

2. Copy your video files into the assets folder:
   - `assets/hero-video.mp4`
   - `assets/hero-video.webm`

3. Ensure file names match exactly what's in the HTML

### 5. Test Your Video

Open `http://localhost:8000` in your browser and check:
- ✅ Video plays automatically
- ✅ Video loops seamlessly
- ✅ Dark overlay is visible
- ✅ Text is readable over the video
- ✅ Particles animation still works

### 6. Alternative: Use a Placeholder

If you don't have a video yet, you can use a solid color or gradient:

Replace the video section in `index.html` with:
```html
<!-- Gradient Background (temporary) -->
<div class="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-red-950"></div>
```

### 7. Customize the Overlay Darkness

To adjust the dark overlay opacity, edit the overlay div in `index.html`:

```html
<!-- Lighter overlay -->
<div class="absolute inset-0 bg-black/40"></div>

<!-- Current (medium) -->
<div class="absolute inset-0 bg-black/60"></div>

<!-- Darker overlay -->
<div class="absolute inset-0 bg-black/80"></div>
```

### Current Hero Structure

```
Hero Section
├── Background Video (autoplay, loop, muted)
├── Dark Overlay (bg-black/60 = 60% opacity)
├── Particle Canvas (floating emojis)
└── Content (logo, text, buttons)
```

### Troubleshooting

**Video doesn't play:**
- Check file paths are correct
- Ensure video files are in the `assets` folder
- Try a different browser
- Check browser console for errors

**Video loads slowly:**
- Compress the video to under 5MB
- Consider using a video hosting service (Vimeo, YouTube)
- Add a poster image for faster perceived loading

**Video looks choppy:**
- Reduce video resolution
- Lower the frame rate to 24-30 FPS
- Use a simpler video with less motion

### Production Tips

For deployment, consider:
1. **CDN hosting**: Upload video to a CDN for faster global loading
2. **Lazy loading**: Load video after page content loads
3. **Mobile optimization**: Serve smaller video files to mobile devices
4. **Fallback image**: Show a poster image if video fails to load

Enjoy your stunning video background! 🎬✨
