import React, { useReducer } from "react";
type Action = { type: "change" };
type State = { text: string };
const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "change":
      return {text: "RikkeiSoft"};
    default:
      return state;
  }
};
export default function ChangeState() {
  const [state, dispatch] = useReducer(reducer, {text: "Rikkei Academy"});
  return (
    <div>
      <div>{state.text}</div>
      <button onClick={() => dispatch({ type: "change" })}>Change</button>
    </div>
  );
}