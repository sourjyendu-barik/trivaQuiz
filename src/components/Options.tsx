import React from "react";
import type { OptionClickHandler } from "../types/types";
type optionProp = {
  options: string[];
  onClickOption: OptionClickHandler;
};
const Options: React.FC<optionProp> = ({ options, onClickOption }) => {
  return (
    <>
      {options.map((op, index) => (
        <div
          key={index}
          className="d-flex align-items-center border border-2 border-light-subtle rounded-3 p-3 mb-3"
          style={{ cursor: "pointer" }}
          onClick={() => onClickOption(op)}
        >
          <div
            className="bg-light text-secondary fw-bold rounded-2 d-flex align-items-center justify-content-center me-3"
            style={{ width: "32px", height: "32px" }}
          >
            {String.fromCharCode(65 + index)}
          </div>
          <div className="fw-medium">{op}</div>
        </div>
      ))}
    </>
  );
};

export default Options;
