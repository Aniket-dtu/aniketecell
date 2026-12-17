import React from "react";

const Button = ({ styles }) => (
  <a
    href="/ca/login"
    className={`summit-btn-primary py-3.5 px-7 text-base ${styles}`}
  >
    Get Started
  </a>
);

export default Button;
