import SocialLinks from "../SocialLink/SocialLink.jsx";
import Button from "../../../components/ui/button/Button.jsx";
import { buttonData } from "../../data/buttonData.js";
import { getImagesByArtist } from "../../data/imagesData.js";

import "./ArtistsProfileCard.css";

export default function ArtistsProfileCard({ artist }) {
  const {
    id,
    slug,
    name,
    profileRole,
    image,
    profileImages = [],
    specialty,
    styles = [],
    availability,
    socials,
    intro,
    bio = [],
    quote,
  } = artist;

  const firstName = name.split(" ")[0];
  const [roleEn, roleEs] = profileRole.split(" · ");
  const number = String(id).padStart(2, "0");

  const customPhotos = profileImages.map((photo, index) => ({
    id: `profile-${index}`,
    src: photo.src,
    alt: photo.alt,
  }));

  const fallbackMainPhoto = image
    ? [{ id: "main-image", src: image, alt: `Retrato de ${name}` }]
    : [];

  const mosaicPhotos = [
    ...customPhotos,
    ...getImagesByArtist(slug),
    ...fallbackMainPhoto,
  ]
    .filter((photo, idx, arr) => photo.src && arr.findIndex((p) => p.src === photo.src) === idx)
    .slice(0, 3);

  const hasMosaic = mosaicPhotos.length === 3;
  const [mainPhoto, ...sidePhotos] = mosaicPhotos;

  return (
    <section className="artist__profile" aria-label={`Perfil de ${name}`}>
      <div className="artist__profile-top">
        <div className="artist__profile-info">
          <p className="artist__profile-eyebrow">
            <span>{number}</span>
            <span className="artist__profile-line" aria-hidden="true" />
            <span>{roleEn}</span>
            <h1></h1>
          </p>

          <h1 className="artist__profile-name">{name}</h1>
          {roleEs && <p className="artist__profile-role">{roleEs}</p>}

          {quote && (
            <blockquote className="artist__profile-quote">{quote}</blockquote>
          )}

          <div className="artist__profile-actions">
            <Button
              {...buttonData.hero}
              label={`Agendar con ${firstName}`}
              href="/#contacto"
              className="artist__profile-cta"
            />

            <SocialLinks
              items={socials}
              ownerName={name}
              className="artist__profile-socials"
            />
          </div>
        </div>

        <aside className="artist__profile-side">
          <div className="artist__profile-photo-frame">
            {hasMosaic ? (
              <div className="artist__profile-mosaic">
                <img
                  src={mainPhoto.src}
                  alt={mainPhoto.alt}
                  className="artist__profile-photo artist__profile-photo--main"
                />
                {sidePhotos.map((photo) => (
                  <img
                    key={photo.id}
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="artist__profile-photo"
                  />
                ))}
              </div>
            ) : (
              <img
                src={image}
                alt={`Retrato de ${name}`}
                className="artist__profile-photo"
              />
            )}
          </div>
        </aside>
      </div>

      <dl className="artist__profile-facts">
        <div className="artist__profile-fact">
          <dt>Especialidad</dt>
          <dd>{specialty}</dd>
        </div>
        <div className="artist__profile-fact">
          <dt>Estilos</dt>
          <dd className="artist__profile-styles">
            {styles.length > 0 ? (
              styles.join(" · ")
            ) : (
              <span className="artist__profile-chip">Personalizado</span>
            )}
          </dd>
        </div>
        <div className="artist__profile-fact">
          <dt>Disponibilidad</dt>
          <dd>{availability}</dd>
        </div>
      </dl>

      <div className="artist__profile-story">
        <div className="artist__profile-story-head">
          <p className="artist__profile-story-kicker">
            <span className="artist__profile-line" aria-hidden="true" />
            <span>Sobre {firstName}</span>
          </p>
          <h2 className="artist__profile-story-title">Su historia</h2>
        </div>

        <div className="artist__profile-bio">
          {intro && <p className="artist__profile-intro">{intro}</p>}
          {bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}