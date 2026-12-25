import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Calendar from "../../components/Calendar/Calendar";
import { postTask } from "../../services/tasks";

const topics = [
  { name: "Web Design", color: "_orange" },
  { name: "Research", color: "_green" },
  { name: "Copywriting", color: "_purple" },
];

const formatIsoToShort = (iso) => {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
};

export default function AddTaskPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [topic, setTopic] = useState("Web Design");
  const [date, setDate] = useState("08.09.23");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setError("");

    if (title.trim().length < 3) {
      setError("Название задачи должно быть не менее 3 символов");
      return;
    }
    if (description.trim().length < 3) {
      setError("Описание задачи должно быть не менее 3 символов");
      return;
    }

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;

    if (!token) {
      setError("Нет авторизации");
      return;
    }

    try {
      setIsSubmitting(true);
      await postTask({
        token,
        task: {
          title: title.trim(),
          description: description.trim(),
          topic,
          status: "Без статуса",
          date,
        },
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="pop-new-card"
      id="popNewCard"
      style={{
        display: "block",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 10,
      }}
    >
      <div className="pop-new-card__container">
        <div className="pop-new-card__block" style={{ maxWidth: "630px" }}>
          <div className="pop-new-card__content">
            <h3 className="pop-new-card__ttl">Создание задачи</h3>

            <a
              href="#"
              className="pop-new-card__close"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              &#10006;
            </a>

            <div className="pop-new-card__wrap">
              <form
                className="pop-new-card__form form-new"
                id="formNewCard"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit();
                }}
              >
                <div className="form-new__block">
                  <label htmlFor="formTitle" className="subttl">
                    Название задачи
                  </label>
                  <input
                    className="form-new__input"
                    type="text"
                    id="formTitle"
                    placeholder="Введите название задачи..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                  />
                </div>

                <div className="form-new__block">
                  <label htmlFor="textArea" className="subttl">
                    Описание задачи
                  </label>
                  <textarea
                    className="form-new__area"
                    id="textArea"
                    placeholder="Введите описание задачи..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </form>

              <Calendar
                selectedDate={date}
                onChange={(iso) => setDate(formatIsoToShort(iso))}
              />
            </div>

            <div className="pop-new-card__categories categories">
              <p className="categories__p subttl">Категория</p>
              <div className="categories__themes">
                {topics.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => setTopic(item.name)}
                    style={{ cursor: "pointer" }}
                    className={`categories__theme ${item.color} ${
                      topic === item.name ? "_active-category" : ""
                    }`}
                  >
                    <p className={item.color}>{item.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>
            )}

            <button
              className="form-new__create _hover01"
              id="btnCreate"
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit}
            >
              {isSubmitting ? "Создание..." : "Создать задачу"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
