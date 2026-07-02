import React from "react";

function App() {
  var pageStyle = {
    fontFamily: "Arial",
    backgroundColor: "#f2f2f2",
    minHeight: "100vh",
    padding: "20px",
  };

  var boxStyle = {
    backgroundColor: "white",
    padding: "20px",
    border: "1px solid #dddddd",
  };

  var titleStyle = {
    color: "#222222",
    fontSize: "32px",
  };

  var buttonStyle = {
    backgroundColor: "blue",
    color: "white",
    border: "none",
    padding: "10px 20px",
    fontSize: "16px",
  };

  return (
    <div style={pageStyle}>
      <div style={boxStyle}>
        <h1 style={titleStyle}>My First React Page</h1>

        <p>Hello, my name is Jaloliddin.</p>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos nobis nostrum facere!</p>

        <h2>About me</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium reprehenderit magnam sunt, nulla quo voluptates dolore. Asperiores cum porro voluptatem!</p>

        <h2>My hobbies</h2>
        <ul>
          <li>playing rubob</li>
          <li>Playing piano</li>
          <li>Play games</li>
        </ul>

        <h2>My Email: </h2>
        <p>Email: jaloliddin@example.com</p>

        <button style={buttonStyle}>Click me</button>
      </div>
    </div>
  );
}

export default App;
