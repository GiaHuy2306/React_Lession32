export interface State {
  email: string;
  password: string;
  name: string;
}

export type Action =
  | { type: "REGISTER_SUCCESS"; payload: State };

export const registerSuccess = (data: State): Action => ({
  type: "REGISTER_SUCCESS",
  payload: data,
});
