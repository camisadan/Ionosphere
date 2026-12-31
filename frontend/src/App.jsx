import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api")
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage("Backend unavailable"));
  }, []);

  return (
    <main>
      <h1>Ionosphere</h1>
      <h6>By Olmac & Camisadan</h6>
      <p>request from test api endpoint says:</p>
      <p>{message}</p>
    </main>
  );
}

export default App;