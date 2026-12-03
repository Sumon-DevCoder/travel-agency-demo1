# Breadcrumb Component Usage Guide

## Overview
The Breadcrumb component can be used on any page to show navigation hierarchy. It automatically generates breadcrumbs from the current pathname, or you can provide custom items.

## Basic Usage

### Auto-generated (Recommended)
The component will automatically generate breadcrumbs from the URL path:

```tsx
import Breadcrumb from "@/components/shared/Breadcrumb";

export default function MyPage() {
  return (
    <div>
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb />
        </div>
      </div>
      {/* Your page content */}
    </div>
  );
}
```

**Example URLs:**
- `/blog` → Home / Blog
- `/about-us` → Home / About Us
- `/package/details` → Home / Package / Details

### Custom Breadcrumbs
You can also provide custom breadcrumb items:

```tsx
import Breadcrumb from "@/components/shared/Breadcrumb";

export default function MyPage() {
  return (
    <div>
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Tours", href: "/package" },
              { label: "Dubai Package" }, // Current page (no href)
            ]}
          />
        </div>
      </div>
      {/* Your page content */}
    </div>
  );
}
```

### Without Home Link
If you don't want to show "Home" in the breadcrumb:

```tsx
<Breadcrumb showHome={false} />
```

### Custom Styling
You can add custom classes:

```tsx
<Breadcrumb className="text-lg" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `BreadcrumbItem[]` | `undefined` | Custom breadcrumb items. If not provided, auto-generates from pathname |
| `showHome` | `boolean` | `true` | Whether to show "Home" as the first breadcrumb |
| `className` | `string` | `""` | Additional CSS classes |

## BreadcrumbItem Interface

```tsx
interface BreadcrumbItem {
  label: string;  // Display text
  href?: string;   // Optional link URL (if not provided, item is shown as current page)
}
```

## Examples for Different Pages

### Blog Page
```tsx
<Breadcrumb />
// Auto-generates: Home / Blog
```

### Package Details Page
```tsx
<Breadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Packages", href: "/package" },
    { label: "Dubai Tour" },
  ]}
/>
```

### Query Page
```tsx
<Breadcrumb />
// Auto-generates: Home / Query
```

### Contact Page
```tsx
<Breadcrumb />
// Auto-generates: Home / Contact
```

## Styling Tips

1. **Add background and border:**
```tsx
<div className="bg-white border-b">
  <div className="container mx-auto px-4 py-4">
    <Breadcrumb />
  </div>
</div>
```

2. **Add spacing:**
```tsx
<div className="bg-white border-b mb-6">
  <div className="container mx-auto px-4 py-4">
    <Breadcrumb />
  </div>
</div>
```

3. **Full-width background:**
```tsx
<div className="bg-gray-50 border-b">
  <div className="container mx-auto px-4 py-4">
    <Breadcrumb />
  </div>
</div>
```

