import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PageContainer,
  CardBlock,
  Title,
  Label,
  Input,
  TextArea,
  CategoriesRow,
  CategoryBadge,
  ButtonsRow,
  CreateButton,
  BackButton,
} from "./AddTaskPage.styled";

export default function AddTaskPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("orange");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <PageContainer>
      <CardBlock onSubmit={handleSubmit}>
        <Title>Создание задачи</Title>

        <div>
          <Label>Название задачи</Label>
          <Input
            type="text"
            placeholder="Введите название задачи..."
            required
          />
        </div>

        <div>
          <Label>Описание задачи</Label>
          <TextArea placeholder="Введите описание задачи..." required />
        </div>

        <div>
          <Label>Категория</Label>
          <CategoriesRow>
            <CategoryBadge
              type="button"
              $color="orange"
              $active={category === "orange"}
              onClick={() => setCategory("orange")}
            >
              Web Design
            </CategoryBadge>
            <CategoryBadge
              type="button"
              $color="green"
              $active={category === "green"}
              onClick={() => setCategory("green")}
            >
              Research
            </CategoryBadge>
            <CategoryBadge
              type="button"
              $color="purple"
              $active={category === "purple"}
              onClick={() => setCategory("purple")}
            >
              Copywriting
            </CategoryBadge>
          </CategoriesRow>
        </div>

        <ButtonsRow>
          <BackButton type="button" onClick={() => navigate("/")}>
            Отмена
          </BackButton>
          <CreateButton type="submit">Создать задачу</CreateButton>
        </ButtonsRow>
      </CardBlock>
    </PageContainer>
  );
}
