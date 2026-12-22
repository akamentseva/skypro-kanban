import styled from "styled-components";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  padding: 20px 16px;
`;

export const CardBlock = styled.form`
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

export const Title = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 10px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 6px;
  display: block;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  outline: none;

  &::placeholder {
    color: #94a6be;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  height: 150px;
  padding: 14px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  resize: vertical;

  &::placeholder {
    color: #94a6be;
  }
`;

export const CategoriesRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
`;

export const CategoryBadge = styled.button`
  border: none;
  padding: 8px 20px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.4)};
  background-color: ${({ $color }) => {
    if ($color === "green") return "#b4fdd1";
    if ($color === "purple") return "#e9d4ff";
    return "#ffe4c2";
  }};
  color: ${({ $color }) => {
    if ($color === "green") return "#06b16e";
    if ($color === "purple") return "#9a48f1";
    return "#ff6d00";
  }};
`;

export const ButtonsRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
`;

export const CreateButton = styled.button`
  width: 132px;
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

export const BackButton = styled.button`
  height: 30px;
  padding: 0 14px;
  background: transparent;
  color: #565eef;
  border-radius: 4px;
  border: 1px solid #565eef;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background-color: #33399b;
    color: #fff;
  }
`;
