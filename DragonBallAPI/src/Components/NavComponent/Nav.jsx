import "./Nav.css";
export const Nav = () => {
  return (
    <>
      <nav>
        <div>
          <img
            id="dragon"
            src="https://web.dragonball-api.com/images-compress/android-icon-192x192.webp"
            alt="imageslink"
          />
        </div>
        <div className="options">
          <a href="https://web.dragonball-api.com/documentation">Docs</a>
          <a href="https://web.dragonball-api.com/about">About</a>
          <a id="yellobtn" href="https://web.dragonball-api.com/support">
            SUPPORT US
          </a>
        </div>
      </nav>
    </>
  );
};
