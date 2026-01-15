# SEO Optimizer

A comprehensive SEO skill for auditing, optimizing, and generating SEO-ready code for the ecommerce platform. Covers both technical SEO and content optimization.

## Trigger Phrases
- `/seo`
- `/seo-audit`
- `/meta-tags`
- "optimize for search"
- "add meta tags"
- "improve SEO"
- "generate structured data"

## Instructions

When this skill is invoked, determine whether the user needs:
1. **SEO Audit** - Analyze existing pages for SEO issues
2. **Code Generation** - Create SEO components, meta tags, structured data
3. **Optimization** - Improve existing SEO implementation

### Prerequisites

Before working on SEO tasks, check:
1. `client/src/` - Existing page components
2. `public/` - robots.txt, sitemap.xml if they exist
3. Package.json - Check if `react-helmet-async` or similar is installed

---

## Part 1: Technical SEO

### Meta Tags Template

Generate React Helmet components for each page type:

```tsx
// client/src/components/seo/SEOHead.tsx
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'product' | 'article';
  noIndex?: boolean;
  keywords?: string[];
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonical,
  ogImage = '/og-default.jpg',
  ogType = 'website',
  noIndex = false,
  keywords = [],
}) => {
  const siteName = 'Your ERP Ecommerce';
  const fullTitle = `${title} | ${siteName}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};
```

### Page-Specific Meta Tags

#### Homepage
```tsx
<SEOHead
  title="B2B Ecommerce & ERP Solutions"
  description="Streamline your business with our integrated ecommerce and ERP platform. Manage inventory, orders, and customers in one place."
  ogType="website"
  keywords={['ecommerce', 'ERP', 'B2B', 'inventory management', 'order management']}
/>
```

#### Product Page
```tsx
<SEOHead
  title={product.name}
  description={product.shortDescription || product.description.substring(0, 160)}
  canonical={`https://yoursite.com/products/${product.slug}`}
  ogType="product"
  ogImage={product.images[0]?.url}
  keywords={[product.category, product.brand, ...product.tags]}
/>
```

#### Category Page
```tsx
<SEOHead
  title={`${category.name} - Shop All Products`}
  description={`Browse our selection of ${category.name}. ${category.productCount} products available with fast shipping.`}
  canonical={`https://yoursite.com/categories/${category.slug}`}
  keywords={[category.name, 'shop', 'buy online', ...category.relatedTerms]}
/>
```

### Structured Data (JSON-LD)

#### Organization Schema
```tsx
// client/src/components/seo/OrganizationSchema.tsx
export const OrganizationSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Your Company Name",
    "url": "https://yoursite.com",
    "logo": "https://yoursite.com/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-XXX-XXX-XXXX",
      "contactType": "customer service",
      "availableLanguage": ["English"]
    },
    "sameAs": [
      "https://facebook.com/yourcompany",
      "https://twitter.com/yourcompany",
      "https://linkedin.com/company/yourcompany"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
```

#### Product Schema
```tsx
// client/src/components/seo/ProductSchema.tsx
interface ProductSchemaProps {
  product: {
    name: string;
    description: string;
    sku: string;
    price: number;
    currency: string;
    image: string;
    brand: string;
    availability: 'InStock' | 'OutOfStock' | 'PreOrder';
    rating?: { value: number; count: number };
  };
}

export const ProductSchema: React.FC<ProductSchemaProps> = ({ product }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "sku": product.sku,
    "image": product.image,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": product.currency,
      "availability": `https://schema.org/${product.availability}`,
      "url": window.location.href
    },
    ...(product.rating && {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.rating.value,
        "reviewCount": product.rating.count
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
```

#### BreadcrumbList Schema
```tsx
// client/src/components/seo/BreadcrumbSchema.tsx
interface BreadcrumbItem {
  name: string;
  url: string;
}

export const BreadcrumbSchema: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
```

### Robots.txt Template
```txt
# robots.txt for Ecommerce ERP

User-agent: *
Allow: /

# Disallow admin/ERP areas
Disallow: /admin/
Disallow: /dashboard/
Disallow: /api/
Disallow: /cart/
Disallow: /checkout/
Disallow: /account/

# Disallow search and filter pages (duplicate content)
Disallow: /*?sort=
Disallow: /*?filter=
Disallow: /*?page=

# Allow specific bots to crawl faster
User-agent: Googlebot
Crawl-delay: 1

User-agent: Bingbot
Crawl-delay: 2

# Sitemap location
Sitemap: https://yoursite.com/sitemap.xml
```

### Sitemap Generation
```tsx
// server/src/utils/generateSitemap.js
const generateSitemap = async () => {
  const baseUrl = process.env.SITE_URL;

  // Fetch dynamic content
  const products = await Product.find({ isActive: true }).select('slug updatedAt');
  const categories = await Category.find({ isActive: true }).select('slug updatedAt');

  const staticPages = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/products', priority: '0.9', changefreq: 'daily' },
    { url: '/categories', priority: '0.8', changefreq: 'weekly' },
    { url: '/about', priority: '0.5', changefreq: 'monthly' },
    { url: '/contact', priority: '0.5', changefreq: 'monthly' },
  ];

  const productPages = products.map(p => ({
    url: `/products/${p.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: p.updatedAt.toISOString()
  }));

  const categoryPages = categories.map(c => ({
    url: `/categories/${c.slug}`,
    priority: '0.7',
    changefreq: 'weekly',
    lastmod: c.updatedAt.toISOString()
  }));

  const allPages = [...staticPages, ...productPages, ...categoryPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages.map(page => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod || new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return sitemap;
};
```

---

## Part 2: Content SEO

### SEO Audit Checklist

When auditing a page, check for:

#### Title Tags
- [ ] Length: 50-60 characters (optimal)
- [ ] Contains primary keyword
- [ ] Unique across site
- [ ] Brand name at end (if space permits)
- [ ] No duplicate titles

#### Meta Descriptions
- [ ] Length: 150-160 characters
- [ ] Contains primary keyword naturally
- [ ] Includes call-to-action
- [ ] Unique for each page
- [ ] Compelling and click-worthy

#### Headings
- [ ] Single H1 per page
- [ ] H1 contains primary keyword
- [ ] Logical heading hierarchy (H1 → H2 → H3)
- [ ] Headings are descriptive, not generic

#### Images
- [ ] All images have alt text
- [ ] Alt text is descriptive (not keyword-stuffed)
- [ ] File names are descriptive (product-name.jpg, not IMG_001.jpg)
- [ ] Images are compressed and optimized
- [ ] Lazy loading implemented for below-fold images

#### URLs
- [ ] Clean, readable URLs (no query strings for main pages)
- [ ] Contain relevant keywords
- [ ] Use hyphens, not underscores
- [ ] Lowercase only
- [ ] No special characters

#### Content
- [ ] Minimum 300 words for main pages
- [ ] Primary keyword in first 100 words
- [ ] Natural keyword density (1-2%)
- [ ] Internal links to related content
- [ ] External links to authoritative sources (where appropriate)

### Image Alt Text Generator

For ecommerce products, follow this pattern:
```
[Brand] [Product Name] - [Key Feature/Color/Size]

Examples:
- "Nike Air Max 90 - Men's Running Shoes in White"
- "Samsung Galaxy S24 - 256GB Smartphone in Titanium Black"
- "Organic Cotton T-Shirt - Women's Relaxed Fit in Navy Blue"
```

### URL Structure Guidelines

```
Homepage:        /
Categories:      /categories/[category-slug]
Subcategories:   /categories/[parent]/[child]
Products:        /products/[product-slug]
Product in Cat:  /categories/[category]/[product-slug]  (if using category context)
Blog:            /blog/[post-slug]
Static pages:    /about, /contact, /shipping, /returns
```

---

## Part 3: SEO Audit Report

When running `/seo-audit`, generate a report in this format:

```markdown
# SEO Audit Report: [Page Name]

## Score: [X/100]

### Critical Issues 🔴
- [ ] Issue description - Impact: High - Fix: [solution]

### Warnings 🟡
- [ ] Issue description - Impact: Medium - Fix: [solution]

### Passed ✅
- [x] Check that passed

### Recommendations
1. [Priority recommendation]
2. [Secondary recommendation]

### Technical Metrics
- Title length: X characters (Target: 50-60)
- Description length: X characters (Target: 150-160)
- H1 count: X (Target: 1)
- Images without alt: X
- Internal links: X
- Load time estimate: X seconds
```

---

## Examples

### Example 1: Add Meta Tags to Product Page
```
User: /seo add meta tags to the product detail page

Result:
1. Checks if react-helmet-async is installed
2. Creates/updates SEOHead component
3. Generates ProductSchema for structured data
4. Shows implementation example for product pages
```

### Example 2: SEO Audit
```
User: optimize for search the homepage

Result:
1. Reads the homepage component
2. Analyzes title, meta, headings, images, content
3. Generates audit report with score
4. Provides specific fixes with code snippets
```

### Example 3: Generate Structured Data
```
User: generate structured data for product listings

Result:
1. Creates ProductSchema component
2. Creates ProductListSchema for category pages
3. Shows how to integrate with existing components
4. Validates JSON-LD output
```

## Notes

- Always check existing SEO implementation before adding new code
- Verify react-helmet-async or similar package is available
- Test structured data with Google's Rich Results Test
- Meta descriptions should be unique - never duplicate across pages
- For ecommerce, product schema is critical for rich snippets
- Keep robots.txt updated when adding new sections
- Regenerate sitemap when adding significant content
- Consider internationalization (hreflang) if multi-language is planned
