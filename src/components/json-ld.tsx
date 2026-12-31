/** Describes the page to search engines. Everything in it must also be visible on the page. */
export function JsonLd({ items }: { items: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": items });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
