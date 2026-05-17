import { useEffect, useState } from "react";
import api from "../services/api";

function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem("userInfo"));

        const { data } = await api.get("/admin/users", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        setUsers(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      {users.map((user) => (
        <div key={user._id} className="border p-4 mb-2">
          <h2>{user.name}</h2>

          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminUsers;
