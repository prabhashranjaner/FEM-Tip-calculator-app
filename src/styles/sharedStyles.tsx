import styled from "styled-components";

export const Label = styled.label`
  color: var(--col-shade-2);
  font-size: 14px;

  @media screen and (min-width: 786px) {
    font-size: 18px;
  }
`;

export const Error = styled.label`
  color: red;
  font-size: 14px;
  @media screen and (min-width: 786px) {
    font-size: 18px;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
`;

export const Icon = styled.img`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 12px;
`;

export const StyledInput = styled.input`
  background-color: var(--col-gray);
  border-radius: 5px;
  width: 100%;
  padding: 8px 6px 8px 16px;
  outline: none;
  border: none;
  font-weight: 700;
  font-size: 20px;
  color: var(--col-darkgreen);
  text-align: right;
  border: 2px solid transparent;

  @media screen and (min-width: 786px) {
    padding: 10px 6px 10px 16px;
    font-size: 22px;
  }

  &:hover {
    border: 2px solid var(--col-green);
  }

  &.error {
    border-color: red;
  }
`;
