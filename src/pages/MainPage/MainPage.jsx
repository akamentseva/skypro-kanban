import Header from "../../components/Header/Header";
import Main from "../../components/Main/Main";

export default function MainPage({ isAuth, setIsAuth }) {
  return (
    <>
      <Header isAuth={isAuth} setIsAuth={setIsAuth} />
      <Main />
    </>
  );
}
