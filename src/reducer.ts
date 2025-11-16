import type { ActionType, StateDataType } from "./type";

export const initialState = {
  bill: 0,
  tip: 5,
  peopleNo: 1,
};

export default function reducer(state: StateDataType, action: ActionType) {
  switch (action.type) {
    case "bill/update":
      return { ...state, bill: action.payload };
    case "tip/update":
      return { ...state, tip: action.payload };
    case "people/update":
      return { ...state, peopleNo: action.payload };

    case "reset":
      return initialState;
    default:
      return state;
  }
}
