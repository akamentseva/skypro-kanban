import styled from "styled-components";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  padding: 16px;
`;

export const ExitBox = styled.div`
  background: #ffffff;
  max-width: 370px;
  width: 100%;
  padding: 50px 60px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  text-align: center;
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 25px;
`;

export const ButtonsGroup = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
`;

export const ConfirmButton = styled.button`
  width: 153px;
  height: 30px;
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

export const CancelButton = styled.button`
  width: 153px;
  height: 30px;
  background-color: transparent;
  color: #565eef;
  border-radius: 4px;
  border: 0.7px solid #565eef;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: #33399b;
    color: #ffffff;
  }
`;
