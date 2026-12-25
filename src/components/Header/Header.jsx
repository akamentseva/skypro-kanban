import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PopUser from "../PopUser/PopUser";
import {
  HeaderWrapper,
  HeaderBlock,
  HeaderNav,
  HeaderBtnMainNew,
  HeaderUser,
} from "./Header.styled";

export default function Header({ isAuth }) {
  const [isPopUserOpen, setIsPopUserOpen] = useState(false);
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const userName = userInfo?.name || userInfo?.login || "Пользователь";
  const userEmail = userInfo?.login || "";

  return (
    <HeaderWrapper>
      <div className="container">
        <HeaderBlock>
          <div className="header__logo _show _light">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              <img src="/images/logo.png" alt="logo" />
            </a>
          </div>

          <HeaderNav>
            {isAuth ? (
              <>
                <HeaderBtnMainNew
                  type="button"
                  onClick={() => navigate("/add-card")}
                >
                  Создать новую задачу
                </HeaderBtnMainNew>

                <HeaderUser
                  href="#user-set-target"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsPopUserOpen(!isPopUserOpen);
                  }}
                >
                  {userName}
                </HeaderUser>

                <PopUser
                  isOpen={isPopUserOpen}
                  userName={userName}
                  userEmail={userEmail}
                />
              </>
            ) : (
              <HeaderBtnMainNew
                type="button"
                onClick={() => navigate("/login")}
              >
                Войти
              </HeaderBtnMainNew>
            )}
          </HeaderNav>
        </HeaderBlock>
      </div>
    </HeaderWrapper>
  );
}
