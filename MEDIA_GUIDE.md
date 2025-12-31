# Media Embedding Guide for wtybill

This guide shows you how to embed different types of media content in your static site.

## 🎮 Twitch Stream Embed

### Live Stream:
```html
<iframe
  src="https://player.twitch.tv/?channel=CHANNEL_NAME&parent=yourdomain.com"
  height="360"
  width="640"
  allowfullscreen="true">
</iframe>
```

**Important:**
- Replace `CHANNEL_NAME` with the Twitch channel name
- Replace `parent=yourdomain.com` with your actual domain (e.g., `parent=wtybill.pages.dev`)
- For localhost testing, use `parent=localhost`

### Twitch VOD (Past Broadcast):
```html
<iframe
  src="https://player.twitch.tv/?video=VIDEO_ID&parent=yourdomain.com"
  height="360"
  width="640"
  allowfullscreen="true">
</iframe>
```

### Twitch Chat Embed:
```html
<iframe
  src="https://www.twitch.tv/embed/CHANNEL_NAME/chat?parent=yourdomain.com"
  height="500"
  width="350">
</iframe>
```

## 📺 Bilibili Video Embed

### Standard Video:
```html
<iframe
  src="//player.bilibili.com/player.html?bvid=BV1uT4y1P7CX&page=1"
  scrolling="no"
  border="0"
  frameborder="no"
  framespacing="0"
  allowfullscreen="true"
  width="640"
  height="360">
</iframe>
```

**How to get the BV ID:**
1. Go to the Bilibili video page
2. Look at the URL: `https://www.bilibili.com/video/BV1uT4y1P7CX`
3. Copy the `BV1uT4y1P7CX` part
4. Replace `bvid=YOUR_BV_ID` in the iframe

### Responsive Bilibili Embed:
```html
<div style="position: relative; padding-bottom: 56.25%; height: 0;">
  <iframe
    src="//player.bilibili.com/player.html?bvid=BV1uT4y1P7CX"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    scrolling="no"
    border="0"
    frameborder="no"
    allowfullscreen="true">
  </iframe>
</div>
```

## 🖼️ Images & GIFs

### Static Images:
```html
<img src="/your-image.jpg" alt="Description">
<img src="/your-image.png" alt="Description">
```

### Animated GIFs:
```html
<img src="/your-animation.gif" alt="Description">
```

### External Images:
```html
<img src="https://example.com/image.jpg" alt="Description">
```

**Best Practices:**
- Place images in the `/public` folder
- Use WebP format for better compression: `image.webp`
- Always include `alt` text for accessibility
- Optimize images before uploading (use tools like TinyPNG)

### Image Gallery:
```html
<div class="gallery">
  <img src="/image1.jpg" alt="Image 1" class="gallery-item">
  <img src="/image2.jpg" alt="Image 2" class="gallery-item">
  <img src="/image3.jpg" alt="Image 3" class="gallery-item">
</div>
```

## 🎬 Video Content

### Local Video Files:
```html
<video controls width="640">
  <source src="/your-video.mp4" type="video/mp4">
  <source src="/your-video.webm" type="video/webm">
  Your browser does not support the video tag.
</video>
```

**Supported formats:**
- `.mp4` (H.264) - Best compatibility
- `.webm` (VP9) - Better compression
- `.ogg` - Open source option

### Video with Autoplay (muted):
```html
<video autoplay muted loop playsinline width="640">
  <source src="/background-video.mp4" type="video/mp4">
</video>
```

### YouTube Video:
```html
<iframe
  width="640"
  height="360"
  src="https://www.youtube.com/embed/VIDEO_ID"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen>
</iframe>
```

## 🎵 Audio Content

### Audio Player:
```html
<audio controls>
  <source src="/your-audio.mp3" type="audio/mpeg">
  <source src="/your-audio.ogg" type="audio/ogg">
  Your browser does not support the audio element.
</audio>
```

## 📱 Responsive Embeds

### Make any embed responsive:
```html
<div class="responsive-embed">
  <iframe src="..." frameborder="0" allowfullscreen></iframe>
</div>
```

**CSS for responsive embeds:**
```css
.responsive-embed {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;
  overflow: hidden;
}

.responsive-embed iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

## 📂 File Organization

```
/public
├── images/
│   ├── photo1.jpg
│   ├── photo2.webp
│   └── animation.gif
├── videos/
│   ├── intro.mp4
│   └── demo.webm
└── audio/
    └── background.mp3
```

Access files in HTML:
```html
<img src="/images/photo1.jpg" alt="Photo">
<video src="/videos/intro.mp4" controls></video>
<audio src="/audio/background.mp3" controls></audio>
```

## 🔧 Adding New Media to Your Site

1. **Add files to `/public` folder:**
   ```bash
   /public/my-image.jpg
   /public/my-video.mp4
   ```

2. **Reference in `index.html`:**
   ```html
   <img src="/my-image.jpg" alt="My image">
   <video src="/my-video.mp4" controls></video>
   ```

3. **Test locally:**
   ```bash
   npm run dev
   ```

4. **Build and deploy:**
   ```bash
   npm run build
   git add .
   git commit -m "Add new media content"
   git push
   ```

## 💡 Performance Tips

1. **Optimize images:**
   - Use WebP format when possible
   - Compress images (aim for <200KB per image)
   - Use lazy loading: `<img loading="lazy" src="...">`

2. **Optimize videos:**
   - Compress videos before uploading
   - Use appropriate resolution (1080p max for web)
   - Consider hosting large videos on YouTube/Vimeo

3. **Use CDN for external resources:**
   - Images: Cloudinary, ImageKit
   - Videos: YouTube, Vimeo, Cloudflare Stream

## 🎨 Styling Media

All media sections in your site use the `.media-section` class for consistent styling. You can customize in `/public/style.css`.

## 🌐 Live Examples

Your `index.html` already has working examples for:
- ✅ Twitch embed
- ✅ Bilibili embed
- ✅ Image gallery
- ✅ Video player

Just replace the placeholder content with your actual media!

## 🚀 Why Vanilla HTML/CSS/TS Works Great

For your use case (embedded media + static content), you **don't need React/Vue/etc** because:

1. ✅ **Embeds are just iframes** - No framework needed
2. ✅ **Images/videos are native HTML5** - Works out of the box
3. ✅ **Vite handles assets perfectly** - Fast builds, optimized output
4. ✅ **Lightweight** - Your site will load instantly
5. ✅ **Easy to maintain** - Simple HTML, no complex state management

## 📚 Additional Resources

- [Twitch Embed Documentation](https://dev.twitch.tv/docs/embed/video-and-clips)
- [Bilibili Video Parameters](https://www.bilibili.com/blackboard/help.html)
- [HTML5 Video](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
- [Responsive Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)

