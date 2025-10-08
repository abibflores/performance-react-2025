import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import List from "../components/List";
import { fetchData } from "../utils/mockApi";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetchData().then((result) => {
      console.log("📡 API response:", result);
      setData(result);
      setLoading(false);
    });
  }, [data]);

  return (
    <div className="page">
      <h1>DataFetcher</h1>
      {loading ? <Spinner /> : <List data={data} />}
    </div>
  );
}

export default DataFetcher;
