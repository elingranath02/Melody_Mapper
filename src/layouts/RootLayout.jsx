import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { useLocation } from "react-router-dom";


function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const gameOrResult = location.pathname.includes('/game') || location.pathname.includes('/result');

  return (
    <div className="">
      <header className=" bg-[#488CA0] sticky top-0 z-50">
        <nav className="flex justify-between">
          {/* Navigation bar for larger screens */}
          <div className="hidden md:flex justify-between flex-auto my-3 mx-6">
            {!gameOrResult && (<>
            <div className="flex space-x-6 text-white">
              <NavLink to="/">Home</NavLink>

              <NavLink to="/leaderboard">Leaderboard</NavLink>
              <NavLink to="/howtoplay">How To Play</NavLink>
              <NavLink to="/about">About Us</NavLink>
            </div>
            <div className="flex space-x-6 text-white">
              <NavLink to="/signin">Sign In</NavLink>
              <NavLink to="/signup">Sign Up</NavLink>
            </div>
            </>)}
            {gameOrResult &&
            (<>
            </>)}
          </div>

          {/* Navigation bar for smaller screens */}
          <div className="md:hidden flex justify-between flex-auto">
            {!gameOrResult && (<>
            <div className="flex space-x-6">
              <NavLink to="/">Home</NavLink>
            </div>

            {/* Hamburger menu */}
            <div className="flex space-x-6">
              <button
                className="relative w-5 h-5 flex flex-col justify-center items-center space-y-1"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <div
                  className={`w-6 h-0.5 rounded-full bg-black ${
                    menuOpen ? "rotate-45 absolute transition" : ""
                  }`}
                />
                <div
                  className={`w-6 h-0.5 rounded-full bg-black  ${
                    menuOpen ? " opacity-0" : ""
                  }`}
                />
                <div
                  className={`w-6 h-0.5 rounded-full bg-black  ${
                    menuOpen ? "-rotate-45 absolute transition" : ""
                  }`}
                />
              </button>
            </div>

            {menuOpen && (
              <div className="flex flex-col space-y-4 items-center p-6 absolute top-11 left-0 w-full z-10 bg-gray-500">
                <NavLink to="/leaderboard" onClick={() => setMenuOpen(false)}>
                  Leaderboard
                </NavLink>
                <NavLink to="/howtoplay" onClick={() => setMenuOpen(false)}>
                  How To Play
                </NavLink>
                <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                  About Us
                </NavLink>
                <NavLink to="/signin" onClick={() => setMenuOpen(false)}>
                  Sign In
                </NavLink>
                <NavLink to="/signup" onClick={() => setMenuOpen(false)}>
                  Sign Up
                </NavLink>
              </div>
            )}
            </>)}
            {gameOrResult &&(<>
            </>)}
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;
