import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyles";
import Calculator from "./ui/Calculator";

const AppWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 1.5rem;
  gap: 2rem;

  @media screen and (min-width: 786px) {
    padding-top: 4rem;
    gap: 5rem;
  }
`;

const Logo = styled.img`
  width: 70px;
  object-fit: cover;
  @media screen and (min-width: 786px) {
    width: 100px;
  }
`;

function App() {
  return (
    <AppWrapper>
      <GlobalStyles />
      <Logo src="/public/images/logo.svg" alt="logo" />
      <Calculator />
    </AppWrapper>
  );
}

export default App;
