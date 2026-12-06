const highlights = [
  'Made in Jamnagar.',
  'Bathroom fittings and plumbing solutions.',
  'Masterpiece architectural hardware.',
  'Wholesale and project enquiries.',
];

export default function BrandHighlights() {
  return (
    <section className="brand-highlights" aria-label="Brand highlights">
      <ul aria-label="Aquahevan at a glance">
        {highlights.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </section>
  );
}
