import { titleData } from "../../data/titleData.js";
import Button from "../button/Button.jsx";
import "./Title.css";

export default function Title({ page, button }) {
  const data = titleData[page];
  if (!data) return null;

  return (
    <div className="title">
      <h2>{data.title}</h2>
      <span className="title__line" aria-hidden="true" />
      <p>{data.description}</p>
      {button && <Button {...button} className="title__cta" />}
    </div>
  );
}