import styled from "styled-components";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  padding: 20px 16px;
`;

export const CardBox = styled.div`
  background: #ffffff;
  padding: 40px 30px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  width: 100%;
  max-width: 630px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #000000;
`;

export const IdBadge = styled.span`
  font-size: 12px;
  background: #eaeef6;
  color: #565eef;
  padding: 4px 10px;
  border-radius: 20px;
  font-weight: 600;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 6px;
  display: block;
`;

export const TextArea = styled.textarea`
  width: 100%;
  height: 160px;
  padding: 14px;
  background: #eaeef6;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
`;

export const ButtonsRow = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

export const ButtonPrimary = styled.button`
  height: 30px;
  padding: 0 14px;
  background-color: #565eef;
  color: #ffffff;
  border-radius: 4px;
  border: none;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background-color: #33399b;
  }
`;

export const ButtonOutline = styled.button`
  height: 30px;
  padding: 0 14px;
  background: transparent;
  color: #565eef;
  border-radius: 4px;
  border: 0.7px solid #565eef;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background-color: #33399b;
    color: #ffffff;
  }
`;
