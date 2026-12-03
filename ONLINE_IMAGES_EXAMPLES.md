# Online Image URLs for PageHero

## Free Image Sources

### Unsplash (Recommended)
High-quality, free images perfect for hero sections:
- Website: https://unsplash.com
- Format: `https://images.unsplash.com/photo-[ID]?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80`

### Pexels
Another great free image source:
- Website: https://www.pexels.com
- Format: Direct image URLs

## Example URLs for Different Pages

### Blog Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Travel blog with laptop and map
```

### About Us Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Team meeting/office
```

### Contact Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Contact/communication
```

### Gallery Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Beautiful landscape
```

### Package/Tour Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Travel destination
```

### Visa Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Passport/travel documents
```

### Query Page
```tsx
backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
// Customer service/consultation
```

## How to Find Images on Unsplash

1. Go to https://unsplash.com
2. Search for keywords like:
   - "travel"
   - "tourist"
   - "destination"
   - "adventure"
   - "vacation"
3. Click on an image
4. Click "Download" button
5. Copy the image URL from the download link
6. Or use the direct Unsplash Source URL format:
   ```
   https://images.unsplash.com/photo-[PHOTO_ID]?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80
   ```

## Unsplash Source URLs (Better Quality)

You can also use Unsplash Source for optimized images:

```tsx
// Format: https://source.unsplash.com/1920x600/?[keyword]
backgroundImage="https://source.unsplash.com/1920x600/?travel"
backgroundImage="https://source.unsplash.com/1920x600/?tourist"
backgroundImage="https://source.unsplash.com/1920x600/?vacation"
backgroundImage="https://source.unsplash.com/1920x600/?adventure"
```

## Example Usage

```tsx
import PageHero from "@/components/shared/PageHero";

export default function MyPage() {
  return (
    <div>
      <PageHero
        title="My Page"
        subtitle="Description"
        backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      {/* Content */}
    </div>
  );
}
```

## Tips

1. **Image Size**: Use images at least 1920px wide for best quality
2. **Aspect Ratio**: 16:9 or 3:1 works best for hero sections
3. **File Size**: Keep images optimized (use `q=80` parameter in Unsplash URLs)
4. **Relevance**: Choose images that match your page content
5. **Overlay**: Adjust `overlayOpacity` (40-70) for better text readability

## Current Configuration

Your `next.config.js` already allows all HTTPS domains:
```js
images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "**", // Allows all HTTPS domains
    },
  ],
}
```

So you can use any online image URL directly! 🎉

