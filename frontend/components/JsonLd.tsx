/**
 * Structured data for search engines (schema.org JSON-LD).
 * Invisible on the page; Google, Bing and others read it to understand
 * who made the site and what each page is about.
 */
export default function JsonLd({ data }: { data: object }) {
  /* "<" is escaped so no text inside can ever close the script tag */
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
