import { useLocation, useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";

export default function Account() {
  const { state } = useLocation();
  const nav = useNavigate();

  const name = state?.name || "Marry Doe";
  const email = state?.email || "Marry@gmail.com";

  return (
    <MobileFrame>
      <h1 className="h1" style={{ marginBottom: 18 }}>Account Settings</h1>

      <div className="profile" style={{ marginBottom: 14 }}>
        <img src="https://i.pravatar.cc/128?img=5" alt="avatar" />
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>
            {name} <span className="badge">Pro</span>
          </div>
          <div style={{ color: "#6b7280", fontSize: 14 }}>{email}</div>
        </div>
      </div>

      <p className="subtitle" style={{ lineHeight: 1.7 }}>
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
        nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
      </p>

      <div style={{ marginTop: "auto" }} />
      <button className="button button-ghost" onClick={() => nav("/")}>
        Back to Welcome
      </button>
    </MobileFrame>
  );
}
