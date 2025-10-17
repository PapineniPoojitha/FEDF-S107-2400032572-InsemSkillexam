import React from "react";
import ReactDOM from "react-dom/client";

function Welcome(props) {
  console.log(`Welcome component called for: ${props.name}`);
  return <h2>Welcome, {props.name}!</h2>;
}


// function App() {
//   console.log("App component called");
//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <Welcome name="Deepak" />
//       <Welcome name="Kalpana" />
//       <Welcome name="Priya" />
//       <Welcome name="Poojitha" />
//       <Welcome name="Sujitha" />
//     </div>
//   );
// }

function App() {
  const names = ["Deepak", "Kalpana", "Priya", "Poojitha", "Sujitha"];
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {names.map((name) => (
        <h2 key={name} style={{ margin: "0" }}>
          Welcome, {name}!
        </h2>
      ))}
    </div>
  );
}


// const rootElement = document.getElementById("root");
// if (rootElement) {
//   const root = ReactDOM.createRoot(rootElement);
//   root.render(
//     <React.StrictMode>
//       <App />
//     </React.StrictMode>
//   );
// }

export default App;

