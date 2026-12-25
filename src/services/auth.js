import axios from "axios";

const API_URL = "https://wedev-api.sky.pro/api/user";

export async function signIn(userData) {
  try {
    const data = await axios.post(`${API_URL}/login`, userData);
    return data.data.user;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Неверный логин или пароль"),
      { cause: error }
    );
  }
}

export async function signUp({ name, login, password }) {
  try {
    const data = await axios.post(API_URL, { login, name, password });
    return data.data.user;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Ошибка регистрации"),
      { cause: error }
    );
  }
}
