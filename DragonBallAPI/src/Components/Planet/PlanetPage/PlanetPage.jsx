import { useLocation } from "react-router-dom";
import "./PlanetPage.css"
export const PlanetPage = () => {
  const location = useLocation();
  const planets = location.state.Planet;
  return (
    <>
      <div className="planetpage">
        <img src={planets.image} alt="name" />
        <p>{planets.description}</p>
      </div>
    </>
  );
};
