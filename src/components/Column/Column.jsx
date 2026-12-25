import Card from "../Card/Card";
import { ColumnContainer, ColumnTitle, CardsContainer } from "./Column.styled";

export default function Column({ title, cards, onCardClick }) {
  return (
    <ColumnContainer>
      <ColumnTitle>
        <p>{title}</p>
      </ColumnTitle>
      <CardsContainer>
        {cards.map((card) => (
          <Card
            key={card._id || card.id}
            id={card._id || card.id}
            topic={card.topic}
            title={card.title}
            date={card.date}
            onCardClick={onCardClick}
          />
        ))}
      </CardsContainer>
    </ColumnContainer>
  );
}
