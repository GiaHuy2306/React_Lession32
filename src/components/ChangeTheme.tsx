import React, { useEffect, useReducer } from "react";

type Theme = { mode: boolean };
type Action = { type: "setTheme" };

const reducer = (state: Theme, action: Action): Theme => {
  switch (action.type) {
    case "setTheme":
      return { mode: !state.mode };
    default:
      return state;
  }
};

export default function ChangeTheme() {
  const [state, dispatch] = useReducer(reducer, { mode: false });

  useEffect(() => {
    if (state.mode) {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [state.mode]);

  return (
    <div>
      <input
        type="checkbox"
        checked={state.mode}
        onChange={() => dispatch({ type: "setTheme" })}
      />
      <span>{state.mode ? "Sang" : "Toi"}</span>
    </div>
  );
}
