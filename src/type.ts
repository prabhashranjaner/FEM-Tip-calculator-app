export type StateDataType = {
  bill: number;
  tip: number;
  peopleNo: number;
};

export type ActionType =
  | {
      type: "bill/update";
      payload: number;
    }
  | { type: "tip/update"; payload: number }
  | { type: "people/update"; payload: number }
  | { type: "reset" };
