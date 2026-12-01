import Title from "../title/Title";
import { getImagesByArtist } from "../../data/imagesData";
import "./ArtistWorks.css";

export default function ArtistWorks({ artist }) {
 
  const gallery = getImagesByArtist(artist.slug);

  if (gallery.length === 0) return null;

  return (
    <section className="artist__works" aria-label={`Trabajos de ${artist.name}`}>
      <header className="artist__works-header">
        <Title page="style" />
      </header>

      <ul className="artist__works-grid">
        {gallery.map((work) => (
          <li key={work.id} className="artist__works-item">
            <figure className="artist__works-figure">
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
    </section>
  );
}