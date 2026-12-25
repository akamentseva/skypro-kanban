import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  fetchTaskById,
  fetchTasks,
  editTask,
  deleteTask,
} from "../../services/tasks";

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

const topics = [
  { name: "Web Design", color: "_orange" },
  { name: "Research", color: "_green" },
  { name: "Copywriting", color: "_purple" },
];

export default function CardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      try {
        setIsLoading(true);
        setError("");

        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        const token = userInfo?.token;
        if (!token) throw new Error("Нет авторизации");

        let foundTask;
        try {
          foundTask = await fetchTaskById({ token, id });
        } catch {
          const all = await fetchTasks({ token });
          foundTask = all.find((t) => (t._id || t.id) === id);
        }

        if (!foundTask) throw new Error("Задача не найдена");
        setTask(foundTask);
      } catch (err) {
        setError(err.message || "Ошибка загрузки задачи");
      } finally {
        setIsLoading(false);
      }
    };

    loadTask();
  }, [id]);

  const handleSave = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;
    if (!token) return;

    try {
      setIsSaving(true);
      await editTask({
        token,
        id,
        task: {
          title: task.title,
          description: task.description,
          topic: task.topic,
          status: task.status,
          date: task.date,
        },
      });
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Удалить задачу?")) return;

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;
    if (!token) return;

    try {
      await deleteTask({ token, id });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  const currentTopicClass =
    topics.find((t) => t.name === task?.topic)?.color || "_orange";

  return (
    <div
      className="pop-browse"
      id="popBrowse"
      style={{
        display: "block",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 10,
      }}
    >
      <div className="pop-browse__container">
        <div className="pop-browse__block">
          <div className="pop-browse__content">
            {isLoading ? (
              <p style={{ textAlign: "center" }}>Загрузка...</p>
            ) : error ? (
              <p style={{ color: "red", textAlign: "center" }}>{error}</p>
            ) : task ? (
              <>
                <div className="pop-browse__top-block">
                  {isEditing ? (
                    <input
                      className="form-new__input"
                      value={task.title}
                      onChange={(e) =>
                        setTask({ ...task, title: e.target.value })
                      }
                    />
                  ) : (
                    <h3 className="pop-browse__ttl">{task.title}</h3>
                  )}

                  <div
                    className={`categories__theme theme-top ${currentTopicClass} _active-category`}
                  >
                    <p className={currentTopicClass}>{task.topic}</p>
                  </div>
                </div>

                <div className="pop-browse__status status">
                  <p className="status__p subttl">Статус</p>
                  <div className="status__themes">
                    {statuses.map((status) => (
                      <div
                        key={status}
                        onClick={() =>
                          isEditing && setTask({ ...task, status })
                        }
                        className={`status__theme ${
                          task.status === status ? "_gray" : "_hide"
                        }`}
                        style={{ cursor: isEditing ? "pointer" : "default" }}
                      >
                        <p className={task.status === status ? "_gray" : ""}>
                          {status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pop-browse__wrap">
                  <form className="pop-browse__form form-browse">
                    <div className="form-browse__block">
                      <label htmlFor="textArea01" className="subttl">
                        Описание задачи
                      </label>
                      <textarea
                        className="form-browse__area"
                        id="textArea01"
                        readOnly={!isEditing}
                        value={task.description || ""}
                        onChange={(e) =>
                          setTask({ ...task, description: e.target.value })
                        }
                        placeholder="Введите описание задачи..."
                      />
                    </div>
                  </form>
                </div>

                <div className="pop-browse__btn-browse">
                  <div className="btn-group">
                    {!isEditing ? (
                      <>
                        <button
                          type="button"
                          className="btn-browse__edit _btn-bor _hover03"
                          onClick={() => setIsEditing(true)}
                        >
                          Редактировать задачу
                        </button>
                        <button
                          type="button"
                          className="btn-browse__delete _btn-bor _hover03"
                          onClick={handleDelete}
                        >
                          Удалить задачу
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-edit__edit _btn-bg _hover01"
                          onClick={handleSave}
                          disabled={isSaving}
                        >
                          {isSaving ? "Сохранение..." : "Сохранить"}
                        </button>
                        <button
                          type="button"
                          className="btn-edit__edit _btn-bor _hover03"
                          onClick={() => setIsEditing(false)}
                        >
                          Отменить
                        </button>
                        <button
                          type="button"
                          className="btn-edit__delete _btn-bor _hover03"
                          onClick={handleDelete}
                        >
                          Удалить задачу
                        </button>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn-browse__close _btn-bg _hover01"
                    onClick={() => navigate("/")}
                  >
                    Закрыть
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
