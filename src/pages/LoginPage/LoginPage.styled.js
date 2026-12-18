import styled from "styled-components";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eaeef6;
  padding: 16px;
`;

export const FormBox = styled.form`
  background: #ffffff;
  padding: 40px 30px;
  border-radius: 10px;
  border: 0.7px solid #d4dbe5;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 370px;
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  text-align: center;
  color: #000000;
  margin-bottom: 10px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  color: #000;

  &::placeholder {
    color: #94a6be;
  }

  &:focus {
    border-color: #565eef;
  }
`;

export const Button = styled.button`
  height: 40px;
  background-color: #565eef;
  color: #ffffff;
  border-radius: 4px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #33399b;
  }
`;

export const FooterText = styled.p`
  text-align: center;
  font-size: 14px;
  color: #94a6be;
`;

export const LinkButton = styled.button`
  background: none;
  border: none;
  color: #565eef;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  margin-left: 5px;

  &:hover {
    color: #33399b;
  }
`;

export const ErrorText = styled.p`
  color: #ff0000;
  font-size: 14px;
  text-align: center;
`;
