import React from "react";
import type { InputProps } from "../types/input.types";

interface InputWithRangeProps extends InputProps {
  rangeText?: string; // новая пропса для подсказки
}

const Input: React.FC<InputWithRangeProps> = ({
  label,
  name,
  type,
  value,
  onChange,
  onBlur,
  error,
  touched,
  rangeText,
}) => {
  const isValid = touched && !error;

  return (
    <div className="input-wrapper">
      <label htmlFor={name}>
        {label}{" "}
        {rangeText && (
          <span style={{ fontWeight: 400, fontSize: "12px", color: "#555" }}>
            ({rangeText})
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={
          error && touched ? "input-error" : isValid ? "input-valid" : ""
        }
      />
      {touched && error && <p className="error">{error}</p>}
      {isValid && <p className="success">Всё верно</p>}
    </div>
  );
};

export default Input;
