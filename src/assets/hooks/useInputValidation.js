import { useState } from "react";

const useInputValidation = (initialValue, validator, errorMessage) => {
  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(false);

  const onChange = (e) => {
    setValue(e.target.value);
    setTouched(true);
  };

  const validateInput = () => {
    return validator(value);
  };

  const error = touched && value.trim() !== "" && !validateInput() ? errorMessage : "";

  return { value, onChange, validateInput, error, touched };
};

export default useInputValidation;
