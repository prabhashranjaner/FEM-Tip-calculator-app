import type { Dispatch } from "react";
import type { ActionType, StateDataType } from "../type";
import styled from "styled-components";
import { flexBetween } from "../styles/utilityStyle";

const StyledDisplay = styled.div`
  border-radius: 12px;
  padding: 2rem;
  background-color: var(--col-darkgreen);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Row = styled.div`
  ${flexBetween}
`;

const Label = styled.div`
  display: flex;
  flex-direction: column;

  p {
    font-size: 16px;
    color: var(--col-shade-1);

    @media screen and (min-width: 786px) {
      font-size: 18px;
    }
  }

  span {
    font-size: 14px;
    color: var(--col-shade-2);
    @media screen and (min-width: 786px) {
      font-size: 16px;
    }
  }
`;

const Digit = styled.span`
  color: var(--col-green);

  @media screen and (min-width: 786px) {
    font-size: 32px;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 1rem;
  background-color: var(--col-green);
  color: var(--col-darkgreen);
  border-radius: 5px;
  cursor: pointer;
  outline: none;
  transition: all 0.3s;
  font-weight: 700;

  &:hover {
    background-color: var(--col-shade-1);
  }

  @media screen and (min-width: 786px) {
    margin-top: auto;
  }
`;

const Display = ({ state, dispatch }: PropsType) => {
  //    tipAmount =
  let tipAmount = 0;
  if (state.tip > 0 && state.bill > 1) {
    tipAmount = (state.tip / 100) * state.bill;
  }

  let totalAmount = 0;

  if (tipAmount > 0 && state.peopleNo > 0) {
    totalAmount = tipAmount / state.peopleNo;
  }

  return (
    <StyledDisplay>
      <Row>
        <Label>
          <p>Tip Amount</p>
          <span>/ person</span>
        </Label>
        <Digit>${tipAmount.toFixed(2)}</Digit>
      </Row>

      <Row>
        <Label>
          <p>Total</p>
          <span>/ person</span>
        </Label>
        <Digit>${totalAmount.toFixed(2)}</Digit>
      </Row>

      <Button onClick={() => dispatch({ type: "reset" })}>RESET</Button>
    </StyledDisplay>
  );
};

export default Display;

type PropsType = {
  state: StateDataType;
  dispatch: Dispatch<ActionType>;
};
