import { useLocation } from "react-router-dom";
import "./CharacterPage.css"
export const CharacterPage = () => {
  const location = useLocation();
  const characters = location.state.item;
  return (
    <>
      <div className="CharacterPage">
        <img src={characters.image} alt="name" />
        <p>{characters.description}</p>
      </div>
    </>
  );
};
