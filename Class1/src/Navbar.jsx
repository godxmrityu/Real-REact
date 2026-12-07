import Profile from "./Profile";
import { UserContext } from "./UserContext";
import { LoginContext } from "./LoginContext";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const [username, lastname] = useContext(UserContext);
  const [email, password] = useContext(LoginContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <>
      <h1>Navigation Bar</h1>

      <h1>{username}</h1>
      <h1>{lastname}</h1>
      <h1>{email}</h1>
      <h1>{password}</h1>

      <h1>Current Theme: {theme}</h1>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

      <Profile username={username} />
    </>
  );
}

export default Navbar;