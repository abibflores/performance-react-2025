import { useState } from "react";
import { generateUsers } from "../utils/generateUsers";
import UserList from "../components/UserList";

// ❌ Código con bug de performance
function Dashboard() {
  const [count, setCount] = useState(0);
  const [users] = useState(generateUsers(100));

  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div>
        <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>
      </div>

      <UserList users={users} onUserClick={() => console.log("clicked")} />
    </div>
  );
}

export default Dashboard;
