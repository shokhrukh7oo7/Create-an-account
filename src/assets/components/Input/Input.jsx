import "./Input";

const Input = ({ type = "text", name, error, placeholder, value, onChange, autoComplete }) => {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        name={name}
        className={`form-control ${error ? "input-errpr" : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />

      {error && <span className="input-error-message">{error}</span>}
    </div>
  );
};

export default Input;
