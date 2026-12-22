import styled from "styled-components";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  padding: 16px;
  text-align: center;
`;

export const Code = styled.h1`
  font-size: 120px;
  font-weight: 800;
  color: #565eef;
  line-height: 1;
  margin-bottom: 10px;
`;

export const Message = styled.p`
  font-size: 20px;
  color: #94a6be;
  margin-bottom: 30px;
`;

export const HomeButton = styled.button`
  height: 40px;
  padding: 0 24px;
  background-color: #565eef;
  color: #ffffff;
  border-radius: 4px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: #33399b;
  }
`;
