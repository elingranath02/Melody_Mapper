import { NavLink, Outlet } from "react-router-dom";

function RootLayout() {

  return (
    <div>
      <header className="my-3 mx-6">
        <nav className="flex justify-between">
          <div className="flex space-x-6">
            <NavLink to="/">Home</NavLink>

            <NavLink to="/leaderboard">Leaderboard</NavLink>

            <NavLink to="/howtoplay">How To Play</NavLink>
            <NavLink to="/about">About Us</NavLink>
          </div>
          <div className="flex space-x-6">
            <NavLink to="/signin">Sign In</NavLink>
            <NavLink to="/signup">Sign Up</NavLink>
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
