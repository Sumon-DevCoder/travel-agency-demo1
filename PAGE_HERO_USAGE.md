# Page Hero Component Usage Guide

## Overview
`PageHero` হল একটি reusable component যেটি যেকোনো page-এ ব্যবহার করতে পারবেন। এতে background image, title, subtitle, এবং breadcrumb সব কিছুই আছে।

## Features
- ✅ Background image support
- ✅ Auto-generated title from URL
- ✅ Auto-generated breadcrumb
- ✅ Customizable overlay opacity
- ✅ 3 different heights (small, medium, large)
- ✅ Responsive design
- ✅ Beautiful gradient fallback

## Basic Usage

### Simple Usage (Auto-generated)
```tsx
import PageHero from "@/components/shared/PageHero";

export default function MyPage() {
  return (
    <div>
      <PageHero />
      {/* Your page content */}
    </div>
  );
}
```

### With Custom Title & Subtitle
```tsx
<PageHero
  title="Our Blog"
  subtitle="Stay updated with latest travel tips and destination guides"
/>
```

### With Background Image
```tsx
<PageHero
  title="About Us"
  subtitle="Learn more about Gateway Holidays"
  backgroundImage="/images/about-hero.jpg"
/>
```

### Custom Height
```tsx
<PageHero
  title="Contact Us"
  height="small" // or "medium" or "large"
/>
```

### Custom Overlay Opacity
```tsx
<PageHero
  title="Gallery"
  backgroundImage="/images/gallery-hero.jpg"
  overlayOpacity={40} // 0-100 (lower = lighter overlay)
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | Auto-generated | Page title |
| `subtitle` | `string` | `undefined` | Subtitle text below title |
| `backgroundImage` | `string` | `undefined` | Background image URL (uses gradient if not provided) |
| `showBreadcrumb` | `boolean` | `true` | Show/hide breadcrumb |
| `breadcrumbItems` | `Array` | Auto-generated | Custom breadcrumb items |
| `overlayOpacity` | `number` | `50` | Overlay darkness (0-100) |
| `height` | `"small" \| "medium" \| "large"` | `"medium"` | Section height |
| `className` | `string` | `""` | Additional CSS classes |

## Examples for Different Pages

### Blog Page
```tsx
<PageHero
  title="Blog & News"
  subtitle="Stay updated with our latest travel tips, destination guides, and exciting travel stories"
  backgroundImage="/images/blog-hero.jpg"
  height="medium"
  overlayOpacity={60}
/>
```

### About Us Page
```tsx
<PageHero
  title="About Gateway Holidays"
  subtitle="Your trusted travel partner since 2019"
  backgroundImage="/images/about-hero.jpg"
  height="large"
/>
```

### Contact Page
```tsx
<PageHero
  title="Contact Us"
  subtitle="Get in touch with our travel experts"
  backgroundImage="/images/contact-hero.jpg"
  height="small"
/>
```

### Package Page
```tsx
<PageHero
  title="Tour Packages"
  subtitle="Discover amazing destinations around the world"
  backgroundImage="/images/packages-hero.jpg"
/>
```

### Gallery Page
```tsx
<PageHero
  title="Photo Gallery"
  subtitle="Explore beautiful moments from our travelers"
  backgroundImage="/images/gallery-hero.jpg"
  overlayOpacity={40}
/>
```

### Without Background Image (Gradient)
```tsx
<PageHero
  title="Services"
  subtitle="Comprehensive travel solutions"
  // No backgroundImage = uses gradient
/>
```

### Without Breadcrumb
```tsx
<PageHero
  title="Home"
  showBreadcrumb={false}
/>
```

### Custom Breadcrumb
```tsx
<PageHero
  title="Package Details"
  breadcrumbItems={[
    { label: "Home", href: "/" },
    { label: "Packages", href: "/package" },
    { label: "Dubai Tour" },
  ]}
/>
```

## Height Options

- **small**: `200px` (mobile) / `250px` (desktop) - For simple pages
- **medium**: `300px` (mobile) / `350px` (desktop) - Default, balanced
- **large**: `400px` (mobile) / `450px` (desktop) - For important pages

## Overlay Opacity Guide

- `20-30`: Very light overlay, image is very visible
- `40-50`: Balanced (default), good readability
- `60-70`: Darker overlay, better text contrast
- `80-90`: Very dark, maximum text readability

## Image Recommendations

- **Size**: 1920x600px or larger
- **Format**: JPG or WebP
- **Quality**: High quality, optimized
- **Content**: Relevant to the page theme
- **Place images in**: `/public/images/` folder

## Styling Tips

1. **Add spacing after hero:**
```tsx
<div>
  <PageHero title="My Page" />
  <div className="container mx-auto px-4 py-8">
    {/* Content */}
  </div>
</div>
```

2. **Full-width hero:**
```tsx
<PageHero
  title="My Page"
  className="w-full"
/>
```

3. **Custom background color fallback:**
The component uses a gradient if no image is provided. You can customize it by modifying the component.

## Complete Example

```tsx
import PageHero from "@/components/shared/PageHero";
import MyContent from "@/components/MyContent";

export default function MyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero
        title="My Page Title"
        subtitle="This is a descriptive subtitle"
        backgroundImage="/images/my-hero.jpg"
        height="medium"
        overlayOpacity={50}
      />

      {/* Page Content */}
      <div className="container mx-auto px-4 py-12">
        <MyContent />
      </div>
    </div>
  );
}
```

