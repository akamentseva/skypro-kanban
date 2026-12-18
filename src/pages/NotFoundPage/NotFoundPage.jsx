import { useNavigate } from "react-router-dom";
import {
  PageContainer,
  Code,
  Message,
  HomeButton,
} from "./NotFoundPage.styled";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <Code>404</Code>
      <Message>Страница не найдена</Message>
      <HomeButton onClick={() => navigate("/")}>На главную</HomeButton>
    </PageContainer>
  );
}
