// components/Register.tsx
import React, { useReducer } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/reducer/authSlice";
import { useNavigate } from "react-router-dom";

type FormState = {
  email: string;
  password: string;
};

type Action =
  | { type: "setEmail"; value: string }
  | { type: "setPassword"; value: string };

const reducer = (state: FormState, action: Action): FormState => {
  switch (action.type) {
    case "setEmail":
      return { ...state, email: action.value };
    case "setPassword":
      return { ...state, password: action.value };
    default:
      return state;
  }
};

export default function Register() {
  const [state, dispatchForm] = useReducer(reducer, { email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!state.email || !state.password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    dispatch(loginSuccess({ email: state.email, password: state.password }));
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "320px",
        margin: "40px auto",
        padding: "24px",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      <h3 style={{ textAlign: "center" }}>Đăng ký</h3>
      <input
        type="text"
        placeholder="Nhập email..."
        value={state.email}
        onChange={(e) => dispatchForm({ type: "setEmail", value: e.target.value })}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #d1d5db",
          fontSize: "14px",
        }}
      />
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={state.password}
        onChange={(e) =>
          dispatchForm({ type: "setPassword", value: e.target.value })
        }
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #d1d5db",
          fontSize: "14px",
        }}
      />
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#2563eb",
          color: "white",
          fontWeight: "bold",
          fontSize: "15px",
          cursor: "pointer",
        }}
      >
        Đăng ký
      </button>
    </div>
  );
}