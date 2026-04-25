import { CharacterPage } from "./Components/Character/CharacterPage/CharacterPage";
import { Home } from "./Components/HomeComponent/Home";
import { Router, Route, Routes } from "react-router-dom";
import { Layout } from "./Layouts/Layout";
import { EachCard } from "./Components/Character/EachCharacterComponent/EachCard";
import { PlanetLayout } from "./Components/Planet/Planet.component/Planet";
import { CardLayout } from "./Components/Character/CardComponet/Card";
import { PlanetPage } from "./Components/Planet/PlanetPage/PlanetPage";
import { Nav } from "./Components/Character/NavComponent/Nav";
const App = () => {
  return (
    <>
      {/* <Nav /> */}
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/home" index element={<Home />} />
          <Route path="/eachcard" element={<CardLayout />} />
          <Route path="/eachplanet" element={<PlanetLayout />} />
          <Route path="/eachcarddesc" element={<CharacterPage />} />
          <Route path="/eachplanetdesc" element={<PlanetPage />} />
        </Route>
      </Routes>
    </>
  );
};
export default App;
