import type { State, Action } from "../action/Register.action";

const initialState: State = {
  email: "",
  password: "",
  name: ""
};

export default function RegisterReducer(
  state: State = initialState,
  action: Action
): State {
  switch (action.type) {
    case "REGISTER_SUCCESS":
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
        name: action.payload.name
      };
    default:
      return state;
  }
}
