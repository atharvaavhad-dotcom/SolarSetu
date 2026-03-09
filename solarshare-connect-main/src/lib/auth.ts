export interface User {
  id: string;
  name: string;
  email: string;
  role: "producer" | "consumer";
  lat: number;
  lng: number;
  capacity?: number;
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem("solarsetu_user");
  return data ? JSON.parse(data) : null;
}

export function loginUser(email: string, password: string): User | null {
  const users: User[] = JSON.parse(localStorage.getItem("solarsetu_users") || "[]");
  const user = users.find(u => u.email === email);
  if (user) {
    localStorage.setItem("solarsetu_user", JSON.stringify(user));
    return user;
  }
  return null;
}

export function registerUser(user: Omit<User, "id">): User {
  const users: User[] = JSON.parse(localStorage.getItem("solarsetu_users") || "[]");
  const newUser: User = { ...user, id: crypto.randomUUID() };
  users.push(newUser);
  localStorage.setItem("solarsetu_users", JSON.stringify(users));
  localStorage.setItem("solarsetu_user", JSON.stringify(newUser));
  return newUser;
}

export function logoutUser() {
  localStorage.removeItem("solarsetu_user");
}
