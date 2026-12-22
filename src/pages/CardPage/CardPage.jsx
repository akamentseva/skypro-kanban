import { useParams, useNavigate } from "react-router-dom";
import {
  PageContainer,
  CardBox,
  TopRow,
  Title,
  IdBadge,
  Label,
  TextArea,
  ButtonsRow,
  ButtonGroup,
  ButtonPrimary,
  ButtonOutline,
} from "./CardPage.styled";

export default function CardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <PageContainer>
      <CardBox>
        <TopRow>
          <Title>Просмотр и редактирование задачи</Title>
          <IdBadge>ID: {id}</IdBadge>
        </TopRow>

        <div>
          <Label>Описание задачи</Label>
          <TextArea defaultValue={`Описание задачи с ID ${id}`} />
        </div>

        <ButtonsRow>
          <ButtonGroup>
            <ButtonPrimary onClick={() => navigate("/")}>
              Сохранить
            </ButtonPrimary>
            <ButtonOutline onClick={() => navigate("/")}>
              Отменить
            </ButtonOutline>
          </ButtonGroup>
          <ButtonOutline onClick={() => navigate("/")}>Закрыть</ButtonOutline>
        </ButtonsRow>
      </CardBox>
    </PageContainer>
  );
}
