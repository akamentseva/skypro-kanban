import { useNavigate } from "react-router-dom";
import {
  PopUserContainer,
  UserName,
  UserMail,
  ThemeToggle,
  ThemeCheckbox,
  ExitButton,
} from "./PopUser.styled";

export default function PopUser({ isOpen }) {
  const navigate = useNavigate();

  return (
    <PopUserContainer $isOpen={isOpen}>
      <UserName>Ivan Ivanov</UserName>
      <UserMail>ivan.ivanov@gmail.com</UserMail>

      <ThemeToggle>
        <p>Темная тема</p>
        <ThemeCheckbox />
      </ThemeToggle>

      <ExitButton type="button" onClick={() => navigate("/exit")}>
        Выйти
      </ExitButton>
    </PopUserContainer>
  );
}
