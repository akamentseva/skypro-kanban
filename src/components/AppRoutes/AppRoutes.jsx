import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import BoardLayout from "../BoardLayout/BoardLayout";
import LoginPage from "../../pages/LoginPage/LoginPage";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import CardPage from "../../pages/CardPage/CardPage";
import AddTaskPage from "../../pages/AddTaskPage/AddTaskPage";
import ExitPage from "../../pages/ExitPage/ExitPage";
import NotFoundPage from "../../pages/NotFoundPage/NotFoundPage";

export default function AppRoutes() {
  const [isAuth, setIsAuth] = useState(() => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      return Boolean(userInfo?.token);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isAuth) {
      localStorage.removeItem("userInfo");
    }
  }, [isAuth]);

  return (
    <Routes>
      <Route
        element={
          <ProtectedRoute isAuth={isAuth}>
            <BoardLayout isAuth={isAuth} setIsAuth={setIsAuth} />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={null} />
        <Route path="/add-card" element={<AddTaskPage />} />
        <Route path="/card/:id" element={<CardPage />} />
        <Route path="/exit" element={<ExitPage setIsAuth={setIsAuth} />} />
      </Route>

      <Route path="/login" element={<LoginPage setIsAuth={setIsAuth} />} />
      <Route
        path="/register"
        element={<RegisterPage setIsAuth={setIsAuth} />}
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
