import { useNavigate } from "react-router-dom";
import "./EachCard.css";
export const EachCard = ({ item }) => {
  const { id, name, ki, maxKi, race, image } = item;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/eachcarddesc", { state: { item } });
  };

  return (
    <>
      <div className="cardstyle">
        <div className="imagecard" onClick={handleClick}>
          <img src={image} alt={name} />
          <p>{id}</p>
          <p>{name}</p>
          <p>{ki}</p>
          <p>{maxKi}</p>
          <p>{race}</p>
        </div>
      </div>
    </>
  );
};
