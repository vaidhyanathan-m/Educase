import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";
import FormInput from "../components/FormInput";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canLogin = email && password;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!canLogin) return;
    nav("/account", { state: { name: "Marry Doe", email } });
  };

  return (
    <MobileFrame>
      <h1 className="h1">Signin to your Educase account</h1>
      <p className="subtitle" style={{ marginBottom: 16 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form onSubmit={onSubmit}>
        <FormInput label="Email Address" type="email" placeholder="Enter email address" value={email} onChange={setEmail} />
        <FormInput label="Password" type="password" placeholder="Enter password" value={password} onChange={setPassword} />
        <button className="button button-primary" disabled={!canLogin} style={{ marginTop: 8 }}>
          Login
        </button>
      </form>
    </MobileFrame>
  );
}
