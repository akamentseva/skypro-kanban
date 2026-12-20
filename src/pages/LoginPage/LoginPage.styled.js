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
  /* Точные размеры с макета: 368px внешняя, 248px внутренняя -> 60px по бокам */
  width: 368px;
  max-width: 100%;
  padding: 50px 60px;
  border-radius: 20px;
  box-shadow: 0px 4px 67px -12px rgba(0, 0, 0, 0.13);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Title = styled.h2`
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  color: #000000;
  margin-bottom: 20px;
`;

export const Input = styled.input`
  width: 100%;
  height: 35px;
  padding: 8px 10px;
  border: 0.7px solid rgba(148, 166, 190, 0.4);
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  color: #000;
  margin-bottom: 10px;

  &::placeholder {
    color: #94a6be;
  }

  &:focus {
    border-color: #565eef;
  }
`;

export const Button = styled.button`
  width: 100%;
  height: 39px;
  margin-top: 4px;
  margin-bottom: 20px;
  background-color: #565eef;
  color: #ffffff;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #33399b;
  }
`;

export const FooterText = styled.div`
  text-align: center;
  font-size: 14px;
  line-height: 21px;
  color: #94a6be;
`;

export const LinkButton = styled.button`
  display: block;
  margin: 0 auto;
  background: none;
  border: none;
  padding: 0;
  color: #94a6be;
  cursor: pointer;
  font-size: 14px;
  line-height: 21px;
  text-decoration: underline;

  &:hover {
    color: #565eef;
  }
`;

export const ErrorText = styled.p`
  color: #ff0000;
  font-size: 12px;
  text-align: center;
  margin-bottom: 5px;
`;
