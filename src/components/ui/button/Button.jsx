import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./Button.css";

export default function Button({
  label,
  variant = "outline", // "link" | "outline" | "solid"
  href,
  type = "button",
  arrow = false,
  fullWidth = false,
  className = "",
  ...rest // onClick, disabled, aria-*, etc.
}) {
  const classes = [
    "btn",
    `btn--${variant}`,
    fullWidth && "btn--block",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="btn__label">{label}</span>
      {arrow && (
        <>
          <span className="btn__line" aria-hidden="true" />
          <ArrowRight className="btn__arrow" size={16} aria-hidden="true" />
        </>
      )}
    </>
  );

  // Con href: enlace. Rutas internas ("/...") usan Link; anclas y externos usan <a>.
  if (href) {
    return href.startsWith("/") ? (
      <Link to={href} className={classes} {...rest}>
        {content}
      </Link>
    ) : (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  // Sin href: botón real (por ejemplo, el submit del formulario).
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}