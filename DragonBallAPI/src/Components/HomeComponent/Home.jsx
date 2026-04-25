import { CardLayout } from "../Character/CardComponet/Card";
import { EachPlanet } from "../Planet/EachPlanetComponent/EachPlanet";
import { Nav } from "../Character/NavComponent/Nav";
import { PlanetLayout } from "../Planet/Planet.component/Planet";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate("/eachcard");
  };
  const handlePlanetClick = () => {
    navigate("/eachplanet");
  };
  return (
    <>
      <div className="cards">
        <div className="Char" onClick={handleCardClick}>
          <h1>CHARACTERS</h1>
          <img
            src="https://dragonball-api.com/characters/goku_normal.webp"
            alt="target_blank"
          />
          ;
        </div>
        <div className="Plan" onClick={handlePlanetClick}>
          <h1>PLANETS</h1>
          <img
            src="https://dragonball-api.com/planetas/Tierra_Dragon_Ball_Z.webp"
            alt="target_blank"
          />
        </div>
      </div>
    </>
  );
};
