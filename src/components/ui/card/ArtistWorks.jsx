import { useState } from "react";
import Title from "../title/Title";
import CardModal from "../modal/Modal";
import { getImagesByArtist } from "../../data/imagesData";
import "./ArtistWorks.css";

const MAX_ARTIST_WORKS = 12;

export default function ArtistWorks({ artist }) {
  const gallery = getImagesByArtist(artist.slug)
    .slice(0, MAX_ARTIST_WORKS)
    .map((item) => ({
      ...item,
      avatar: item.avatar || artist.avatar,
      artistAvatar: item.artistAvatar || artist.avatar,
      artistName: item.artistName || artist.name,
      artist: item.artist || artist.name,
    }));

  const [openIndex, setOpenIndex] = useState(null);

  if (gallery.length === 0) return null;

  return (
    <section className="artist__works" aria-label={`Trabajos de ${artist.name}`}>
      <header className="artist__works-header">
        <Title page="style" />
      </header>

      <ul className="artist__works-grid">
        {gallery.map((work, index) => (
          <li key={work.id} className="artist__works-item">
            <figure
              className="artist__works-figure"
              onClick={() => setOpenIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenIndex(index);
                }
              }}
            >
              <div className="artist__works-frame">
                <img
                  src={work.src}
                  alt={work.alt}
                  loading="lazy"
                  className="artist__works-image"
                />
              </div>
            </figure>
          </li>
        ))}
      </ul>

      <CardModal
        items={gallery}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
      />
    </section>
  );
}