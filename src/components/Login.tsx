import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/reducer/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(loginSuccess({ email, password }));
    navigate("/");
  };

  return (
    <div>
      <h3>Đăng nhập</h3>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Đăng nhập</button>
    </div>
  );
}
