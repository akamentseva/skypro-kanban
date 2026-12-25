import axios from "axios";

const API_URL = "https://wedev-api.sky.pro/api/kanban";

const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

export async function fetchTasks({ token }) {
  try {
    const res = await axios.get(API_URL, { headers: authHeaders(token) });
    const data = res.data;
    return Array.isArray(data) ? data : data.tasks || [];
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Не удалось загрузить задачи"),
      { cause: error }
    );
  }
}

export async function fetchTaskById({ token, id }) {
  try {
    const res = await axios.get(`${API_URL}/${id}`, {
      headers: authHeaders(token),
    });
    return res.data.task || res.data;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Не удалось загрузить задачу"),
      { cause: error }
    );
  }
}

export async function postTask({ token, task }) {
  try {
    const res = await axios.post(API_URL, task, {
      headers: authHeaders(token),
    });
    return res.data;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Не удалось создать задачу"),
      { cause: error }
    );
  }
}

export async function editTask({ token, id, task }) {
  try {
    const res = await axios.put(`${API_URL}/${id}`, task, {
      headers: authHeaders(token),
    });
    return res.data;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Не удалось сохранить задачу"),
      { cause: error }
    );
  }
}

export async function deleteTask({ token, id }) {
  try {
    const res = await axios.delete(`${API_URL}/${id}`, {
      headers: authHeaders(token),
    });
    return res.data;
  } catch (error) {
    throw (
      new Error(error.response?.data?.error || "Не удалось удалить задачу"),
      { cause: error }
    );
  }
}
