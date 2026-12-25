import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Column from "../Column/Column";
import { fetchTasks } from "../../services/tasks";
import {
  MainWrapper,
  MainBlock,
  MainContent,
  LoadingText,
} from "./Main.styled";

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

const formatDate = (value) => {
  if (!value) return "30.10.23";
  if (/^\d{2}\.\d{2}\.\d{2}$/.test(value)) return value;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
};

export default function Main() {
  const [isLoading, setIsLoading] = useState(true);
  const [cards, setCards] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const getTasks = async () => {
      try {
        setIsLoading(true);
        setError("");

        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        const token = userInfo?.token;

        if (!token) {
          throw new Error("Нет авторизации");
        }

        const tasks = await fetchTasks({ token });
        const normalized = tasks.map((task) => ({
          ...task,
          id: task._id || task.id,
          date: formatDate(task.date),
        }));

        setCards(normalized);
      } catch (err) {
        setError(err.message || "Не удалось загрузить задачи");
      } finally {
        setIsLoading(false);
      }
    };

    getTasks();
  }, [location.pathname]);

  return (
    <MainWrapper $isLoading={isLoading && !error}>
      <div className="container">
        {isLoading ? (
          <LoadingText>Данные загружаются...</LoadingText>
        ) : error ? (
          <LoadingText style={{ color: "red" }}>{error}</LoadingText>
        ) : (
          <MainBlock>
            <MainContent>
              {statuses.map((status) => (
                <Column
                  key={status}
                  title={status}
                  cards={cards.filter((card) => card.status === status)}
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
