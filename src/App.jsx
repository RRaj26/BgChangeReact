import React from "react";
import Button from "./button";
import Hello from "./Hello";
import Random from "./random";

function App() {
  return (
    <>
      <h1>Hello</h1>
      <Button name=" RAJ" surname="RATHOD" phone="1234567890" />
      <Button name=" ROHIT" surname="SHARMAA" phone="0987654321" />
      <Hello></Hello>
      <Random></Random>
      <Random></Random>
      <Random></Random>
      <Random></Random>
    </>
  );
}

export default App;
