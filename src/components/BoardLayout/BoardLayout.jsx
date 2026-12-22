import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Main from "../Main/Main";
import { MainPageWrapper } from "../../pages/MainPage/MainPage.styled";

export default function BoardLayout({ isAuth, setIsAuth }) {
  return (
    <MainPageWrapper>
      <Header isAuth={isAuth} setIsAuth={setIsAuth} />
      <Main />
      <Outlet />
    </MainPageWrapper>
  );
}
