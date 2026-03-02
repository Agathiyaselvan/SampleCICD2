import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Frontend is running successfully </h1>
      <p>CI/CD pipeline working fine!</p>
      <button onClick={() => alert("Button Clicked!")}>
        Click Me
      </button>
    </div>
  );
}

export default App;