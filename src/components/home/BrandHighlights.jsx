const highlights = [
  'Made in Jamnagar.',
  'Bathroom fittings and plumbing solutions.',
  'Masterpiece architectural hardware.',
  'Wholesale and project enquiries.',
];

export default function BrandHighlights() {
  return (
    <section className="brand-highlights" aria-label="Brand highlights">
      <div className="brand-highlights-window" tabIndex={0}>
        <div className="brand-highlights-track">
          <ul aria-label="Aquahevan at a glance">
            {highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <ul aria-hidden="true">
            {highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
