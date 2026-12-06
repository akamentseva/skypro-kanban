import Column from "../Column/Column";
import { cardList } from "../../data";
import { useState, useEffect } from "react";

export default function Main() {
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="main">
      <div className="container">
        {isLoading ? (
          <p
            style={{ textAlign: "center", marginTop: "50px", fontSize: "24px" }}
          >
            Данные загружаются...
          </p>
        ) : (
          <div className="main__block">
            <div className="main__content">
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
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
