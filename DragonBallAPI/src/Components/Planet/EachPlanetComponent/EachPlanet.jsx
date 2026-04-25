import { useNavigate } from "react-router-dom";
import "./EachPlanet.css";
export const EachPlanet = ({ Planet }) => {
  const { id, name, isDestroyed, Description, image } = Planet;

  const navigate = useNavigate();
  const handlePlanetClick = () => {
    navigate("/eachplanetdesc", { state: { Planet } });
  };

  return (
    <>
      <div className="cardstyle">
        <div className="imagecard" onClick={handlePlanetClick}>
          <img src={image} alt={name} />
          <p>{id}</p>
          <p>{name}</p>
          <p>{isDestroyed}</p>
          <p>{Description}</p>
        </div>
      </div>
    </>
  );
};
