import { useNavigate, Link } from "react-router-dom";
import {
  PageContainer,
  FormBox,
  Title,
  Input,
  Button,
  FooterText,
  LinkButton,
  ErrorText,
} from "./LoginPage.styled";

export default function LoginPage({ setIsAuth }) {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsAuth(true);
    navigate("/");
  };

  return (
    <PageContainer>
      <FormBox onSubmit={handleLogin}>
        <Title>Вход в приложение</Title>
        <Input type="text" placeholder="Логин" required />
        <Input type="password" placeholder="Пароль" required />
        <ErrorText />
        <Button type="submit">Войти</Button>
        <FooterText>
          Нет аккаунта?
          <LinkButton as={Link} to="/register">
            Зарегистрироваться
          </LinkButton>
        </FooterText>
      </FormBox>
    </PageContainer>
  );
}
