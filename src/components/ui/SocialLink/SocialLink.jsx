import "./SocialLink.css";

import Facebook from "../../../assets/icons/facebook.png"; 
import Instagram from "../../../assets/icons/instagram.png";
import Whatsapp from "../../../assets/icons/whatsapp.png"; 

const socialLabels = {
  facebook: "Facebook",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
};


const defaultSocials = {
  facebook: { url: "#", icon: Facebook },
  instagram: { url: "#", icon: Instagram },
  whatsapp: { url: "#", icon: Whatsapp },
};

export default function SocialLinks({
  items = defaultSocials, 
  ownerName = "",
  variant = "default", 
  className = "",
}) {
  const entries = Array.isArray(items)
    ? items.map((item, idx) => [
        item.key ?? item.id ?? item.name ?? String(idx),
        item,
      ])
    : Object.entries(items ?? {});

  if (entries.length === 0) return null;

  const listClass = [
    "social-links",
    `social-links--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ul
      className={listClass}
      aria-label={ownerName ? `Redes de ${ownerName}` : "Redes sociales"}
    >
      {entries.map(([key, social], index) => {
        if (!social?.url) return null;

        const isExternal = social.url.startsWith("http");
        const label = social.label ?? social.name ?? socialLabels[key] ?? key;
        const ariaLabel = ownerName ? `${label} de ${ownerName}` : label;

        return (
          <li key={key} className="social-links__item">
            {variant === "capsule" && index > 0 && (
              <span className="social-links__divider" aria-hidden="true" />
            )}
            <a
              href={social.url}
              className="social-links__link"
              aria-label={ariaLabel}
              {...(isExternal && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {social.icon && <img src={social.icon} alt="" />}
            </a>
          </li>
        );
      })}
    </ul>
  );
}