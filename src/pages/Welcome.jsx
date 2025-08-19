import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";

export default function Welcome() {
  const nav = useNavigate();

  return (
    <MobileFrame>
      <div style={{ flex: 1 }} />

      <div>
        <h1 className="h1">Welcome to Educase</h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="bottom-actions">
        <button className="button button-primary" onClick={() => nav("/register")}>
          Create Account
        </button>
        <button className="button button-ghost" onClick={() => nav("/login")}>
          Already Registered? Login
        </button>
      </div>
    </MobileFrame>
  );
}
