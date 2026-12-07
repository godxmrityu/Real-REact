import { useContext } from "react";
import { LoginContext } from "./LoginContext";

function Profile({ username }) {
  const [email, password] = useContext(LoginContext);

  return (
    <>
      <h1>Profile</h1>
      <h1>{username}</h1>
      <h1>{email}</h1>
      <h1>{password}</h1>
    </>
  );
}

export default Profile;