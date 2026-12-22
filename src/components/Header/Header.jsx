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
                  Ivan Ivanov
                </HeaderUser>

                <PopUser isOpen={isPopUserOpen} />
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
