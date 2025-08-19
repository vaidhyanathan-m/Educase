import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";
import FormInput from "../components/FormInput";
import RadioGroup from "../components/RadioGroup";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const update = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const submit = (e) => {
    e.preventDefault();
    // Simulate success & go to account page
    nav("/account", { state: { name: form.fullName || "Marry Doe", email: form.email || "Marry@gmail.com" } });
  };

  return (
    <MobileFrame>
      <h1 className="h1" style={{ marginBottom: 18 }}>Create your PopX account</h1>

      <form onSubmit={submit} style={{ marginTop: 2, display: "flex", flexDirection: "column", gap: 6 }}>
        <FormInput label="Full Name" required value={form.fullName} onChange={update("fullName")} placeholder="Marry Doe" />
        <FormInput label="Phone number" required value={form.phone} onChange={update("phone")} placeholder="Marry Doe" />
        <FormInput label="Email address" required value={form.email} onChange={update("email")} placeholder="Marry Doe" type="email" />
        <FormInput label="Password" required value={form.password} onChange={update("password")} placeholder="Marry Doe" type="password" />
        <FormInput label="Company name" value={form.company} onChange={update("company")} placeholder="Marry Doe" />

        <RadioGroup
          label="Are you an Agency?"
          name="agency"
          value={form.agency}
          onChange={update("agency")}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
        />

        <div style={{ marginTop: "auto" }} />
        <button className="button button-primary" type="submit">Create Account</button>
      </form>
    </MobileFrame>
  );
}
