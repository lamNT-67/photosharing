import React, { useState } from "react";
import fetchModel from "../../lib/fetchModelData";

function LoginRegister({ onLogin }) {
  /* ===== LOGIN ===== */
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const user = await fetchModel("/admin/login", {
        method: "POST",
        body: JSON.stringify({
          login_name: loginName,
          password: loginPassword,
        }),
      });
      onLogin(user);
    } catch (err) {
      setError("Login failed");
    }
  };

  /* ===== REGISTER ===== */
  const [reg, setReg] = useState({
    login_name: "",
    password: "",
    password2: "",
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
  });

  const [regMsg, setRegMsg] = useState("");

  const handleRegister = async () => {
    if (reg.password !== reg.password2) {
      setRegMsg("Passwords do not match");
      return;
    }

    try {
      await fetchModel("/user", {
        method: "POST",
        body: JSON.stringify({
          login_name: reg.login_name,
          password: reg.password,
          first_name: reg.first_name,
          last_name: reg.last_name,
          location: reg.location,
          description: reg.description,
          occupation: reg.occupation,
        }),
      });

      setRegMsg("Register successful!");
      setReg({
        login_name: "",
        password: "",
        password2: "",
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
      });
    } catch (err) {
      setRegMsg("Register failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      {/* LOGIN */}
      <h2>Login</h2>
      <input
        placeholder="Login name"
        value={loginName}
        onChange={(e) => setLoginName(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={loginPassword}
        onChange={(e) => setLoginPassword(e.target.value)}
      />
      <br />
      <button onClick={handleLogin}>Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      {/* REGISTER */}
      <h2>Register</h2>
      {Object.keys(reg).map(
        (key) =>
          key !== "password2" && (
            <input
              key={key}
              placeholder={key}
              type={key.includes("password") ? "password" : "text"}
              value={reg[key]}
              onChange={(e) =>
                setReg({ ...reg, [key]: e.target.value })
              }
            />
          )
      )}
      <input
        type="password"
        placeholder="Confirm password"
        value={reg.password2}
        onChange={(e) =>
          setReg({ ...reg, password2: e.target.value })
        }
      />
      <br />
      <button onClick={handleRegister}>Register Me</button>
      {regMsg && <p>{regMsg}</p>}
    </div>
  );
}

export default LoginRegister;
