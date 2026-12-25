import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signIn } from "../../services/auth";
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

  const [formData, setFormData] = useState({
    login: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError("");
  };

  const validateForm = () => {
    if (!formData.login.trim() || !formData.password.trim()) {
      setError("Заполните все поля");
      return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const user = await signIn({
        login: formData.login,
        password: formData.password,
      });

      if (user) {
        localStorage.setItem("userInfo", JSON.stringify(user));
        setIsAuth(true);
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <PageContainer>
      <FormBox onSubmit={handleLogin}>
        <Title>Вход</Title>

        <Input
          type="email"
          name="login"
          placeholder="Эл. почта"
          value={formData.login}
          onChange={handleChange}
        />
        <Input
          type="password"
          name="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={handleChange}
        />

        {error && <ErrorText>{error}</ErrorText>}

        <Button type="submit">Войти</Button>

        <FooterText>
          Нужно зарегистрироваться?
          <LinkButton as={Link} to="/register">
            Регистрируйтесь здесь
          </LinkButton>
        </FooterText>
      </FormBox>
    </PageContainer>
  );
}
