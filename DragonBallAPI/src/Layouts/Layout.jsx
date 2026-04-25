import { Outlet } from "react-router-dom";
import { Nav } from "../Components/Character/NavComponent/Nav";
import { Home } from "../Components/HomeComponent/Home";

export const Layout = () => {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  );
};
