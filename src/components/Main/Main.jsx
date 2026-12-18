import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Column from "../Column/Column";
import { cardList } from "../../data";
import {
  MainWrapper,
  MainBlock,
  MainContent,
  LoadingText,
} from "./Main.styled";

export default function Main() {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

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
              {[
                "Без статуса",
                "Нужно сделать",
                "В работе",
                "Тестирование",
                "Готово",
              ].map((status) => (
                <Column
                  key={status}
                  title={status}
                  cards={cardList.filter((card) => card.status === status)}
                  onCardClick={(id) => navigate(`/card/${id}`)}
                />
              ))}
            </MainContent>
          </MainBlock>
        )}
      </div>
    </MainWrapper>
  );
}
