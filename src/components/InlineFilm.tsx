import { useState } from 'react';
import type { MediaItem } from '../data/media';

/** A film placed inside a page. Nothing downloads until it is played. */
export default function InlineFilm({ item }: { item: MediaItem }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="inline-film">
      {playing ? (
        <video
          src={item.src}
          poster={item.poster}
          aria-label={item.alt}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play film: ${item.caption}`}>
          <img src={item.poster} alt={item.alt} loading="lazy" decoding="async" />
          <span className="film-play" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
