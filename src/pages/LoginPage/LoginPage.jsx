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
        <Title>Вход</Title>
        <Input type="text" placeholder="Эл. почта" required />
        <Input type="password" placeholder="Пароль" required />
        <ErrorText />
        <Button type="submit">Войти</Button>
        <FooterText>
          Нужно зарегистрироваться? <br />
          <LinkButton as={Link} to="/register">
            Регистрируйтесь здесь
          </LinkButton>
        </FooterText>
      </FormBox>
    </PageContainer>
  );
}
