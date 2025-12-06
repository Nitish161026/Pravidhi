import React, { useEffect, useState } from "react";
import "./Users.css";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.log("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  const removeUser = async (id) => {
    if (!window.confirm("Are you sure you want to remove this user?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/trash/${id}`, {
        method: "PUT",
      });

      const data = await res.json();

      if (data.success) {
        setUsers(users.filter((u) => u._id !== id));
        alert("User moved to Trash!");
      } else {
        alert("Error removing user.");
      }
    } catch (error) {
      console.log("Remove error:", error);
    }
  };

  return (
    <div className="users-page">
      <h1 className="users-title">Users Management</h1>

      <div className="users-grid">
        {users.map((user) => (
          <div key={user._id} className="user-card">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p className="joined-date">
              Joined: {new Date(user.createdAt).toLocaleDateString()}
            </p>

            <button className="remove-btn" onClick={() => removeUser(user._id)}>
              Remove User
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
