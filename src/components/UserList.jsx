import { memo } from "react";

const UserList = memo(({ users, onUserClick }) => {
  console.log("💥 UserList rendered");

  return (
    <div className="user-list">
      <h3>Lista de Usuarios ({users.length})</h3>
      {users.map((user) => (
        <div key={user.id} onClick={onUserClick} className="user-item">
          <strong>{user.name}</strong> - {user.email} ({user.department})
        </div>
      ))}
    </div>
  );
});

UserList.displayName = "UserList";

export default UserList;
