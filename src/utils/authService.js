export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

export const getCurrentUser = () => {
  return localStorage.getItem("currentUser");
};

export const setCurrentUser = (email) => {
  localStorage.setItem("currentUser", email);
};

export const removeCurrentUser = () => {
  localStorage.removeItem("currentUser");
};