import styled from "styled-components";

export const MainWrapper = styled.main`
  width: 100%;
  min-height: calc(100vh - 70px);
  background-color: ${({ $isLoading }) => ($isLoading ? "#ffffff" : "#eaeef6")};
`;

export const MainBlock = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;

  @media screen and (max-width: 1200px) {
    width: 100%;
    margin: 0 auto;
    padding: 40px 0 64px;
  }
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;
  @media screen and (max-width: 1200px) {
    display: block;
  }
`;

export const LoadingText = styled.p`
  text-align: center;
  margin-top: 50px;
  font-size: 24px;
  color: #94a6be;
  background: transparent;
`;
