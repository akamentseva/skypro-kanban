import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../services/auth";
import {
  PageContainer,
  FormBox,
  Title,
  Input,
  Button,
  FooterText,
  LinkButton,
  ErrorText,
} from "./RegisterPage.styled";

export default function RegisterPage({ setIsAuth }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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
    if (
      !formData.name.trim() ||
      !formData.login.trim() ||
      !formData.password.trim()
    ) {
      setError("Заполните все поля");
      return false;
    }
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const user = await signUp(formData);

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
      <FormBox onSubmit={handleRegister}>
        <Title>Регистрация</Title>

        <Input
          type="text"
          name="name"
          placeholder="Имя"
          value={formData.name}
          onChange={handleChange}
        />
        <Input
          type="text"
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

        <Button type="submit">Зарегистрироваться</Button>

        <FooterText>
          Уже есть аккаунт?
          <LinkButton as={Link} to="/login">
            Войти
          </LinkButton>
        </FooterText>
      </FormBox>
    </PageContainer>
  );
}
