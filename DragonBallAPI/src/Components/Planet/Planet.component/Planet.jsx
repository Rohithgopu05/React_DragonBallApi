import { getPlanets } from "../../../api/DragonBallApi";
import { EachPlanet } from "../EachPlanetComponent/EachPlanet";
import "./Planet.css";
import { useEffect, useState } from "react";

export const PlanetLayout = () => {
  const [planetDetails, setPlanetDetails] = useState(null);
  useEffect(() => {
    const FetchPlanets = async () => {
      try {
        const PlanetResponse = await getPlanets();
        setPlanetDetails(PlanetResponse);
      } catch (error) {
        console.log(`Error at  FetchPlanets : ${JSON.stringify(error)}`);
      }
    };
    FetchPlanets();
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
        <div className="box">
          {planetDetails &&
            planetDetails.map((eachplanet) => {
              return <EachPlanet Planet={eachplanet} />;
            })}
        </div>
      </div>
    </>
  );
};
