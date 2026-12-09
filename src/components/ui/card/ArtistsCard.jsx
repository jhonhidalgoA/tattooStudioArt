import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import SocialLinks from "../SocialLink/SocialLink";

import "./ArtistsCard.css";

export default function ArtistsCard({ artist }) {
  return (
    <article className="artist-card">
      <div className="artist-card__img-wrapper">
        <img src={artist.image} alt={artist.name} />
        <SocialLinks
          items={artist.socials}
          ownerName={artist.name}
          className="artist-card__socials"
        />
      </div>
      <div className="artist-card__info">
        <div className="artist-card__text">
          <h3 className="artist-card__name">
            {artist.link ? (
              <Link to={artist.link} className="artist-card__link">
                {artist.name}
              </Link>
            ) : (
              artist.name
            )}
          </h3>
          <p className="artist-card__tag">
            <span>{artist.role}</span>
          </p>
        </div>
        {artist.link && (
          <span className="artist-card__profile" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        )}
      </div>
    </article>
  );
}