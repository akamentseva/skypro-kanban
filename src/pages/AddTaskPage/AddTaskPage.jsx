import { useNavigate } from "react-router-dom";

export default function AddTaskPage() {
  const navigate = useNavigate();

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
                style={{ maxWidth: "100%" }}
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate("/");
                }}
              >
                <div className="form-new__block">
                  <label htmlFor="formTitle" className="subttl">
                    Название задачи
                  </label>
                  <input
                    className="form-new__input"
                    type="text"
                    name="name"
                    id="formTitle"
                    placeholder="Введите название задачи..."
                    autoFocus
                  />
                </div>

                <div className="form-new__block">
                  <label htmlFor="textArea" className="subttl">
                    Описание задачи
                  </label>
                  <textarea
                    className="form-new__area"
                    name="text"
                    id="textArea"
                    style={{ maxWidth: "100%" }}
                    placeholder="Введите описание задачи..."
                  ></textarea>
                </div>
              </form>
            </div>

            <div className="pop-new-card__categories categories">
              <p className="categories__p subttl">Категория</p>
              <div className="categories__themes">
                <div className="categories__theme _orange _active-category">
                  <p className="_orange">Web Design</p>
                </div>
                <div className="categories__theme _green">
                  <p className="_green">Research</p>
                </div>
                <div className="categories__theme _purple">
                  <p className="_purple">Copywriting</p>
                </div>
              </div>
            </div>

            <button
              className="form-new__create _hover01"
              id="btnCreate"
              type="button"
              onClick={() => navigate("/")}
            >
              Создать задачу
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
