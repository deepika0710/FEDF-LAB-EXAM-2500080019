import React, { useEffect, useState } from "react"
import axios from "axios"

function APIDemo() {

  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const showData = async () => {
    try {
      const response = await axios.get(
        "https://dummy-json.mock.beeceptor.com/posts"
      );
      setData(response.data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    showData();
  }, []);

  return (
    <div>
      <h2>
        <u>Axios Demo</u>
      </h2>

      {error ? (
        <b>{error}</b>
      ) : data.length === 0 ? (
        <b>Loading...</b>
      ) : (
        <table border={1}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Body</th>
              <th>Link</th>
            </tr>
          </thead>

          <tbody>
            {data.map((product, index) => (
              <tr key={index}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.body}</td>
                <td>{product.link}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default APIDemo;