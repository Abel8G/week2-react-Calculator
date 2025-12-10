import React, { useState } from "react";
import "./Calculator.css"; // We'll add some basic styles

const Calculator = () => {
  const [input, setInput] = useState("");

  const appendClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <input type="text" value={input} readOnly />
      <div className="buttons">
        {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === "=") {
                calculate();
              } else {
                appendClick(btn);
              }
            }}
          >
            {btn}
          </button>
        ))}
        <button onClick={clear} className="clear">
          C
        </button>
      </div>
    </div>
  );
};

export default Calculator;
