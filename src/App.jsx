import { useEffect, useState } from "react";
import DataList from "./components/DataList";
import Loader from "./components/Loader";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load data");
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <h2>Users List</h2>
      <DataList users={users} />
    </div>
  );
}