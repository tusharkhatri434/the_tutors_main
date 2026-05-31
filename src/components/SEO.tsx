import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical: string;
  ogType?: "website" | "article";
  jsonLd?: Record<string, any> | Record<string, any>[];
}

const SITE_SUFFIX = " | The Original TUTORS";
const TITLE_LIMIT = 60;
const DESC_LIMIT = 160;

/** Trim text to a max length on a word boundary, appending an ellipsis when cut. */
const clamp = (text: string, limit: number): string => {
  const t = text.trim().replace(/\s+/g, " ");
  if (t.length <= limit) return t;
  const sliced = t.slice(0, limit - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const base = lastSpace > limit * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return base.replace(/[\s,;:.\-–—]+$/, "") + "…";
};

/** Ensure title <= 60 chars, appending brand suffix when it fits. */
const buildTitle = (raw: string): string => {
  const base = raw.trim().replace(/\s+/g, " ");
  if (base.length > TITLE_LIMIT) return clamp(base, TITLE_LIMIT);
  if (/the original tutors/i.test(base)) return base;
  if (base.length + SITE_SUFFIX.length <= TITLE_LIMIT) return base + SITE_SUFFIX;
  return base;
};

const SEO = ({ title, description, canonical, ogType = "website", jsonLd }: SEOProps) => {
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const safeTitle = buildTitle(title);
  const safeDescription = clamp(description, DESC_LIMIT);
  return (
    <Helmet>
      <title>{safeTitle}</title>
      <meta name="description" content={safeDescription} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={safeTitle} />
      <meta property="og:description" content={safeDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={ogType} />
      <meta name="twitter:title" content={safeTitle} />
      <meta name="twitter:description" content={safeDescription} />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  );
};

export default SEO;
