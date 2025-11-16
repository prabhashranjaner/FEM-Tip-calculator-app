import styled from "styled-components";
import {
  Error,
  Icon,
  InputWrapper,
  Label,
  StyledInput,
} from "../styles/sharedStyles";
import type { ActionType, StateDataType } from "../type";
import { useState, type ChangeEvent, type Dispatch } from "react";

const StyledBillInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  @media screen and (min-width: 786px) {
    gap: 10px;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3px;
`;

const BillInput = ({ state, dispatch }: PropsType) => {
  const [error, setError] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (isNaN(Number(value))) return;

    if (Number(value) < 0) {
      setError("Negative value!");
    } else {
      setError("");
    }

    dispatch({ type: "bill/update", payload: Number(value) });
  };
  return (
    <StyledBillInput>
      <Top>
        <Label>Bill</Label>
        {error && <Error>{error}</Error>}
      </Top>
      <InputWrapper>
        <Icon alt="dollar" src="/images/icon-dollar.svg" />
        <StyledInput
          type="number"
          value={state.bill}
          onChange={handleInputChange}
          className={`${error ? "error" : ""}`}
        />
      </InputWrapper>
    </StyledBillInput>
  );
};

export default BillInput;

type PropsType = {
  state: StateDataType;
  dispatch: Dispatch<ActionType>;
};
