import PopUser from "../PopUser/PopUser";
import { useState } from "react";
import {
  HeaderWrapper,
  HeaderBlock,
  HeaderNav,
  HeaderBtnMainNew,
  HeaderUser,
} from "./Header.styled";
export default function Header() {
  const [isPopUserOpen, setIsPopUserOpen] = useState(false);
  return (
    <HeaderWrapper>
      <div className="container">
        <HeaderBlock>
          <div className="header__logo _show _light">
            <a href="" target="_self">
              <img src="images/logo.png" alt="logo" />
            </a>
          </div>
          <div className="header__logo _dark">
            <a href="" target="_self">
              <img src="images/logo_dark.png" alt="logo" />
            </a>
          </div>
          <HeaderNav>
            <HeaderBtnMainNew id="btnMainNew">
              <a href="#popNewCard">Создать новую задачу</a>
            </HeaderBtnMainNew>
            <HeaderUser
              href="#user-set-target"
              className="header__user _hover02"
              onClick={(e) => {
                e.preventDefault();
                setIsPopUserOpen(!isPopUserOpen);
              }}
            >
              Ivan Ivanov
            </HeaderUser>
            {isPopUserOpen && <PopUser />}
          </HeaderNav>
        </HeaderBlock>
      </div>
    </HeaderWrapper>
  );
}
