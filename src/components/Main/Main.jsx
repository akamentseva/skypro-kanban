import Column from "../Column/Column";
import { cardList } from "../../data";
import { useState, useEffect } from "react";

import {
  MainWrapper,
  MainBlock,
  MainContent,
  LoadingText,
} from "./Main.styled";

export default function Main() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MainWrapper>
      <div className="container">
        {isLoading ? (
          <LoadingText>Данные загружаются...</LoadingText>
        ) : (
          <MainBlock>
            <MainContent>
              <Column
                title="Без статуса"
                cards={cardList.filter((card) => card.status === "Без статуса")}
              />
              <Column
                title="Нужно сделать"
                cards={cardList.filter(
                  (card) => card.status === "Нужно сделать",
                )}
              />
              <Column
                title="В работе"
                cards={cardList.filter((card) => card.status === "В работе")}
              />
              <Column
                title="Тестирование"
                cards={cardList.filter(
                  (card) => card.status === "Тестирование",
                )}
              />
              <Column
                title="Готово"
                cards={cardList.filter((card) => card.status === "Готово")}
              />
            </MainContent>
          </MainBlock>
        )}
      </div>
    </MainWrapper>
  );
}
