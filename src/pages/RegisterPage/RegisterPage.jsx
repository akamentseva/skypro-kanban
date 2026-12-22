import { useNavigate, Link } from "react-router-dom";
import {
  PageContainer,
  FormBox,
  Title,
  Input,
  Button,
  FooterText,
  LinkButton,
} from "./RegisterPage.styled";

export default function RegisterPage({ setIsAuth }) {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setIsAuth(true);
    navigate("/");
  };

  return (
    <PageContainer>
      <FormBox onSubmit={handleRegister}>
        <Title>Регистрация</Title>
        <Input type="text" placeholder="Имя" required />
        <Input type="text" placeholder="Эл. почта" required />
        <Input type="password" placeholder="Пароль" required />
        <Button type="submit">Зарегистрироваться</Button>
        <FooterText>
          Уже есть аккаунт?
          <LinkButton as={Link} to="/login">
            Войдите здесь
          </LinkButton>
        </FooterText>
      </FormBox>
    </PageContainer>
  );
}
