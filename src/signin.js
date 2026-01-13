import React from "react";
import { greeting } from "./greet";
import { useState } from "react";

const signIn = (props) => {
  const [name, setName] = useState("mariee6744");

  return (
    <ul>
      <li>
        <button>Restore Saved</button>
      </li>
      <li>
        <button>Sign in as {props.name}</button>
      </li>
      <li>
        <button>Sign In</button>
      </li>
      <li>
        <button>Contact</button>
      </li>
      <li>
        <button>Partners</button>
      </li>
    </ul>
  );
};

export default signIn;
