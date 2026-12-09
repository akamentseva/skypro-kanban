import {
  PopUserContainer,
  UserName,
  UserMail,
  ThemeToggle,
  ThemeCheckbox,
  ExitButton,
} from "./PopUser.styled";

export default function PopUser({ isOpen }) {
  return (
    <PopUserContainer $isOpen={isOpen}>
      <UserName>Ivan Ivanov</UserName>
      <UserMail>ivan.ivanov@gmail.com</UserMail>

      <ThemeToggle>
        <p>Темная тема</p>
        <ThemeCheckbox />
      </ThemeToggle>

      <ExitButton type="button">
        <a href="#popExit">Выйти</a>
      </ExitButton>
    </PopUserContainer>
  );
}
