import { useNavigate } from "react-router-dom";
import {
  PageContainer,
  ExitBox,
  Title,
  ButtonsGroup,
  ConfirmButton,
  CancelButton,
} from "./ExitPage.styled";

export default function ExitPage({ setIsAuth }) {
  const navigate = useNavigate();

  const handleExit = () => {
    localStorage.removeItem("userInfo");
    setIsAuth(false);
    navigate("/login");
  };

  return (
    <PageContainer>
      <ExitBox>
        <Title>Выйти из аккаунта?</Title>
        <ButtonsGroup>
          <ConfirmButton type="button" onClick={handleExit}>
            Да, выйти
          </ConfirmButton>
          <CancelButton type="button" onClick={() => navigate("/")}>
            Нет, остаться
          </CancelButton>
        </ButtonsGroup>
      </ExitBox>
    </PageContainer>
  );
}
