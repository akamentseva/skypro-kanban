import styled, { css, keyframes } from "styled-components";
import { theme } from "../../theme";

const cardAnimation = keyframes`
  0% { height: 0; opacity: 0; }
  100% { height: auto; opacity: 1; }
`;

const getTopicColor = (topic) => {
  if (topic === "Research")
    return css`
      background: ${theme.colors.green};
      color: ${theme.colors.greenText};
    `;
  if (topic === "Copywriting")
    return css`
      background: ${theme.colors.purple};
      color: ${theme.colors.purpleText};
    `;
  return css`
    background: ${theme.colors.orange};
    color: ${theme.colors.orangeText};
  `;
};

export const CardItem = styled.div`
  padding: 5px;
  animation-name: ${cardAnimation};
  animation-duration: 500ms;
  animation-timing-function: linear;
`;

export const CardContainer = styled.div`
  width: 220px;
  height: 130px;
  background-color: ${theme.colors.white};
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  padding: 15px 13px 19px;
`;

export const CardGroup = styled.div`
  width: 100%;
  height: 20px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardTheme = styled.div`
  width: auto;
  height: 20px;
  padding: 5px 14px;
  border-radius: 18px;
  ${({ $topic }) => getTopicColor($topic)}
  p {
    font-size: 10px;
    font-weight: 600;
    line-height: 10px;
  }
`;

export const CardBtn = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2px;

  div {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background-color: ${theme.colors.textGray};
  }
`;

export const CardContent = styled.div`
  height: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
`;

export const CardTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  color: ${theme.colors.textMain};
  margin-bottom: 10px;
`;

export const CardDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;

  svg {
    width: 13px;
  }
  p {
    margin-left: 6px;
    font-size: 10px;
    line-height: 13px;
    color: ${theme.colors.textGray};
    letter-spacing: 0.2px;
  }
`;
