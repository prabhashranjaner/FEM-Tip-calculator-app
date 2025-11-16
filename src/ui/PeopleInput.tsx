import styled from "styled-components";
import {
  Error,
  Icon,
  InputWrapper,
  Label,
  StyledInput,
} from "../styles/sharedStyles";
import { useState, type ChangeEvent, type Dispatch } from "react";
import type { ActionType, StateDataType } from "../type";

const StyledPeopleInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3px;
`;

const PeopleInput = ({ state, dispatch }: PropsType) => {
  const [error, setError] = useState("");
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (isNaN(Number(value))) return;

    if (Number(value) === 0) {
      setError("Can't be zero");
    } else {
      setError("");
    }

    dispatch({ type: "people/update", payload: Number(value) });
  };
  return (
    <StyledPeopleInput>
      <Top>
        <Label>Number of People</Label>
        {error && <Error>{error}</Error>}
      </Top>

      <InputWrapper>
        <Icon alt="dollar" src="/images/icon-person.svg" />
        <StyledInput
          type="number"
          value={state.peopleNo}
          onChange={handleInputChange}
          className={`${error ? "error" : ""}`}
        />
      </InputWrapper>
    </StyledPeopleInput>
  );
};

export default PeopleInput;

type PropsType = {
  state: StateDataType;
  dispatch: Dispatch<ActionType>;
};
