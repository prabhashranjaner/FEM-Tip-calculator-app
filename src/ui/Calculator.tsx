import { useReducer } from "react";
import reducer, { initialState } from "../reducer";
import styled from "styled-components";
import BillInput from "./BillInput";
import TipSection from "./TipSection";
import PeopleInput from "./PeopleInput";
import Display from "./Display";

const CalculatorWapper = styled.div`
  border-radius: 12px;
  background-color: white;
  width: 100%;
  max-width: 400px;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media screen and (min-width: 786px) {
    padding: 2rem;
    width: 800px;
    max-width: 95vw;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
`;

const EntrySide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media screen and (min-width: 786px) {
    gap: 1.5rem;
  }
`;

const Calculator = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CalculatorWapper>
      <EntrySide>
        <BillInput state={state} dispatch={dispatch} />
        <TipSection state={state} dispatch={dispatch} />
        <PeopleInput state={state} dispatch={dispatch} />
      </EntrySide>
      <Display state={state} dispatch={dispatch} />
    </CalculatorWapper>
  );
};

export default Calculator;
