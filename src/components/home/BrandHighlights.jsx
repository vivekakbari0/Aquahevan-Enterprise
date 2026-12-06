import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const highlights = [
  'Made in Jamnagar.',
  'Bathroom fittings and plumbing solutions.',
  'Masterpiece architectural hardware.',
  'Wholesale and project enquiries.',
];

export default function BrandHighlights() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="brand-highlights" aria-label="Brand highlights" data-paused={paused || undefined}>
      <div className="brand-highlights-window">
        <div className="brand-highlights-track">
          <ul aria-label="Aquahevan at a glance">
            {highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <ul aria-hidden="true">
            {highlights.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play brand highlights' : 'Pause brand highlights'}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </section>
  );
}
