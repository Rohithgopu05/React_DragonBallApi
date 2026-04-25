import { useNavigate } from "react-router-dom";
import { getCharacter } from "../../../api/DragonBallApi";
import { EachCard } from "../EachCharacterComponent/EachCard";
import "./Card.css";
import { useEffect, useState } from "react";
export const CardLayout = () => {
  const [characterDetails, setCharacterDetails] = useState(null);
  useEffect(() => {
    const FetchCharacters = async () => {
      try {
        const CharResponse = await getCharacter();
        setCharacterDetails(CharResponse);
      } catch (error) {
        console.log(`Error at FetchCharacters: ${JSON.stringify(error)}`);
      }
    };
    FetchCharacters();
  }, []);

  return (
    <>
      <div className="imagelogo">
        <img
          id="dragonimg"
          src="https://web.dragonball-api.com/images-compress/logo_dragonballapi.webp "
          alt="imageslink"
        />
        <h1 id="titleapi">The Dragon Ball API</h1>
        <div className="box"  >
          {characterDetails &&
            characterDetails.map((eachChar) => (
              <EachCard key={eachChar.id} item={eachChar} />
            ))}
        </div>
      </div>
    </>
  );
};
