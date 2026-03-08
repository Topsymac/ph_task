import React from "react";
import "./Button.css";

const Button = ({title, className}) => {
  return <button className={`orderBtn ${className || ''}`}>{title}</button>;
};

export default Button;
