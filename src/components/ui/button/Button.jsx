import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./Button.css";

export default function Button({
  label,
  variant = "outline", 
  href,
  type = "button",
  arrow = false,
  fullWidth = false,
  className = "",
  ...rest 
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
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}