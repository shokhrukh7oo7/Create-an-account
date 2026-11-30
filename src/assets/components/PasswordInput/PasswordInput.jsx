import { useState } from "react";
import "./PasswordInput.css";

import eye from "../../images/eye.svg";
import eyeoff from "../../images/eyeoff.svg";

const PasswordInput = ({ name, placeholder, value, onChange, error, autoComplete }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => {
      return !prev;
    });
  };

  return (
    <div className="input-wrapper password-wrapper">
      <div className="password-input-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          name={name}
          className={`form-control ${error ? "input-error" : value && !error ? "input-success" : ""}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
        />
        <button
          type="button"
          className="password-toggle"
          onClick={togglePassword}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          <img src={showPassword ? eye : eyeoff} alt="" />
        </button>
      </div>

      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};

export default PasswordInput;
