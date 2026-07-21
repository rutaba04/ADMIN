import React from "react";

function Users() {
  const users = [
    {
      id: 1,
      name: "Ali Raza",
      email: "ali@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@example.com",
      role: "Manager",
      status: "Active",
    },
    {
      id: 3,
      name: "Ahmed Hassan",
      email: "ahmed@example.com",
      role: "Customer",
      status: "Offline",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Users Management
      </h1>

      <div className="space-y-4">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow flex justify-between"
          >
            <h2>{user.name}</h2>
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full">
              {user.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;