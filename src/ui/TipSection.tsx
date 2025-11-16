import styled from "styled-components";
import { Label } from "../styles/sharedStyles";
import type { ActionType, StateDataType } from "../type";
import type { Dispatch } from "react";

const StyledTipSection = styled.div``;

const TipPillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 6px;
  justify-content: center;
`;

const TipPill = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: var(--col-darkgreen);
  color: var(--col-shade-1);
  border-radius: 5px;
  width: 110px;
  padding-block: 4px;
  font-size: 18px;
  cursor: pointer;
  @media screen and (min-width: 786px) {
    padding-block: 8px;
  }

  &:hover,
  &.active {
    background-color: var(--col-green);
    color: var(--col-darkgreen);
  }
`;

const CustomTip = styled.input`
  outline: none;
  border: none;
  background-color: var(--col-gray);
  border-radius: 5px;
  width: 110px;
  padding: 4px 6px;
  text-align: right;
  font-weight: 600;
  font-size: 18px;
  border: 2px solid transparent;

  &:focus,
  &:hover {
    border-color: var(--col-shade-1);
  }

  @media screen and (min-width: 786px) {
    padding-block: 8px;
  }
`;

const TipSection = ({ state, dispatch }: PropsType) => {
  const handleClick = (value: number) => {
    if (value === state.tip) return;
    dispatch({ type: "tip/update", payload: value });
  };
  return (
    <StyledTipSection>
      <Label>Select Tip %</Label>
      <TipPillList>
        <TipPill
          className={`${state.tip === 5 ? "active" : ""}`}
          onClick={() => handleClick(5)}
        >
          5%
        </TipPill>
        <TipPill
          className={`${state.tip === 10 ? "active" : ""}`}
          onClick={() => handleClick(10)}
        >
          10%
        </TipPill>
        <TipPill
          className={`${state.tip === 15 ? "active" : ""}`}
          onClick={() => handleClick(15)}
        >
          15%
        </TipPill>
        <TipPill
          className={`${state.tip === 25 ? "active" : ""}`}
          onClick={() => handleClick(25)}
        >
          25%
        </TipPill>
        <TipPill
          className={`${state.tip === 50 ? "active" : ""}`}
          onClick={() => handleClick(50)}
        >
          50%
        </TipPill>
        <CustomTip
          type="number"
          placeholder="Custom"
          onChange={(e) =>
            dispatch({ type: "tip/update", payload: Number(e.target.value) })
          }
        />
      </TipPillList>
    </StyledTipSection>
  );
};

export default TipSection;

type PropsType = {
  state: StateDataType;
  dispatch: Dispatch<ActionType>;
};
