import "./Input.css";

const Input = ({ type = "text", name, error, placeholder, value, onChange, autoComplete }) => {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        name={name}
        className={`form-control ${error ? "input-error" : value && !error ? "input-success" : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
      />

      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};

export default Input;
