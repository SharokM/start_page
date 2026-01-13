import React from "react";
import SignIn from "./signin";
import ReactDOM from "react-dom";
import Confetti from "react-confetti";
import "./styles.css";
import { greeting } from "./greet";

const GreetingMessage = greeting("Marie");

function App() {
  return (
    <div className="App">
      <h1>{GreetingMessage} </h1>
      <Confetti />
      <SignIn name={"name"} />
    </div>
  );
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
