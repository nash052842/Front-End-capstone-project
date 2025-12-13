import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleSignup = () => {
    setIsLoggedIn(true);
    navigate("/");
  };

  return (
    <div className="signup-container">  
      <h2>Sign-up Page</h2>
      <button onClick={handleSignup}>Signup</button>
      <h2> Enter your details to signup</h2>
        <input type="text" placeholder="fullnames" />
        <h3> Enter email </h3>
        <input type="email" placeholder="email" />
        <h3> Enter password </h3>
        <input type="password" placeholder="password" />
    </div>
  );
}
