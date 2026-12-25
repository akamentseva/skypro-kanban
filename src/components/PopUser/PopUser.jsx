import { useNavigate } from "react-router-dom";
import {
  PopUserContainer,
  UserName,
  UserMail,
  ThemeToggle,
  ThemeCheckbox,
  ExitButton,
} from "./PopUser.styled";

export default function PopUser({
  isOpen,
  userName = "Пользователь",
  userEmail = "",
}) {
  const navigate = useNavigate();

  return (
    <PopUserContainer $isOpen={isOpen}>
      <UserName>{userName}</UserName>
      <UserMail>{userEmail}</UserMail>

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
