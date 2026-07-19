import { Link } from "react-router-dom";
import "./HeroStyles.css";

function Hero(props) {
  return (
    <div className={props.cName}>
      <img alt="Hero background" src={props.heroImg} className="hero-img" />
      <div className="hero-text">
        <h1>{props.title}</h1>
        <p>{props.text}</p>
        {props.btnClass === "show" ? (
          <Link to={props.url} className={props.btnClass}>
            {props.buttonText}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

export default Hero;
