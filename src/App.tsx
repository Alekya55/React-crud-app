import { useEffect, useState } from "react";
import * as api from "./api/userApi";
import { User } from "./types/user";
import UserForm from "./Components/UserForm"
import UserList from "./Components/UserList"
import "./App.css";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const loadUsers = async () => {
    const res = await api.getUsers();
    setUsers(res.data);
  };

  useEffect(() => { loadUsers(); }, []);

  const handleSave = async (user: User) => {
    if (selectedUser) await api.updateUser(selectedUser.id!, user);
    else await api.createUser(user);
    setSelectedUser(null);
    loadUsers();
  };

  const handleDelete = async (id: number) => {
    await api.deleteUser(id);
    loadUsers();
  };

  return (
    <div className="container">
      <UserForm selectedUser={selectedUser} onSave={handleSave} />
      <UserList users={users} onEdit={setSelectedUser} onDelete={handleDelete} />
    </div>
  );
}
